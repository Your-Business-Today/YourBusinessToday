import type { SupabaseClient } from '@supabase/supabase-js';
import { CisSubmissionStanding, type CisReturnSubmission } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import { GovTalkClass } from '$lib/data/books/cis/govTalk/govTalkMessage';
import { govTalkDeleteXmlOf, govTalkPollXmlOf } from '$lib/data/books/cis/govTalk/govTalkFollowUps';
import { GovTalkStanding, govTalkErrorWordsOf, type GovTalkAnswer } from '$lib/data/books/cis/govTalk/govTalkAnswer';
import { taxMonthRefusal, type TaxMonth } from '$lib/data/books/cis/taxMonths';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { markCisReturnFiled } from '../cisReturns';
import { findCisReturnSubmissions, keepCisReturnAnswer } from './cisReturnSubmissions';
import { postToTransactionEngine } from './transactionEngine';
import { testTransactionEngine } from './transactionEngineAccess';

/** Whose return HMRC is asked about: the organisation's books, the tax month and who asks. */
export type CisReturnCheck = { organisationId: string; taxMonth: unknown; accountId: string };

const nothingWaiting = 'No return for this month is waiting for HMRC\'s answer: send it first.';

/**
 * Asks the Transaction Engine for HMRC's answer to the month's waiting return. An accepted return is marked filed, which
 * locks the month; a refused one is kept with HMRC's words so it can be put right and sent again. Once answered, the
 * Transaction Engine's copy is deleted, as its protocol asks.
 */
export async function checkCisReturnWithHmrc(supabase: SupabaseClient, check: CisReturnCheck): Promise<CisReturnSubmission> {
	const { organisationId, accountId } = check;
	refuseWhen(taxMonthRefusal('taxMonth', check.taxMonth));
	const taxMonth = check.taxMonth as TaxMonth;
	const submissions = await findCisReturnSubmissions(supabase, organisationId);
	const submission = submissions.get(taxMonth) ?? null;
	if (submission === null || submission.standing !== CisSubmissionStanding.waiting) throw new BooksRefusal(nothingWaiting);
	const { correlationId, pollAddress } = submission;
	const held = { messageClass: GovTalkClass.monthlyReturn, correlationId };
	const answer = await postToTransactionEngine(pollAddress ?? testTransactionEngine.pollAddress, govTalkPollXmlOf(held));
	if (answer.standing === GovTalkStanding.acknowledged) return submission;
	await keepAnswer(supabase, submission, answer);
	if (answer.standing === GovTalkStanding.answered) await markCisReturnFiled(supabase, { organisationId, taxMonth, accountId });
	await postToTransactionEngine(testTransactionEngine.submitAddress, govTalkDeleteXmlOf(held)).catch(() => null);
	return (await findCisReturnSubmissions(supabase, organisationId)).get(taxMonth) as CisReturnSubmission;
}

async function keepAnswer(supabase: SupabaseClient, submission: CisReturnSubmission, answer: GovTalkAnswer): Promise<void> {
	const isAccepted = answer.standing === GovTalkStanding.answered;
	const standing = isAccepted ? CisSubmissionStanding.accepted : CisSubmissionStanding.refused;
	const hmrcAnswer = isAccepted ? answer.body : govTalkErrorWordsOf(answer.errors) || answer.body;
	await keepCisReturnAnswer(supabase, submission.id, { standing, hmrcAnswer });
}
