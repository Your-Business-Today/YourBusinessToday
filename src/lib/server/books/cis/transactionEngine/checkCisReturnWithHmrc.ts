import type { SupabaseClient } from '@supabase/supabase-js';
import { CisSubmissionStanding, type CisReturnSubmission } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import { GovTalkClass } from '$lib/data/books/cis/govTalk/govTalkMessage';
import { GovTalkStanding } from '$lib/data/books/cis/govTalk/govTalkAnswer';
import { taxMonthRefusal, type TaxMonth } from '$lib/data/books/cis/taxMonths';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { markCisReturnFiled } from '../cisReturns';
import { findCisReturnSubmissions, keepCisReturnAnswer } from './cisReturnSubmissions';
import { clearFromTransactionEngine, keptAnswerOf, pollTransactionEngine } from './transactionEngineAnswers';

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
	const answer = await pollTransactionEngine(held, pollAddress);
	if (answer.standing === GovTalkStanding.acknowledged) return submission;
	const kept = keptAnswerOf(answer);
	await keepCisReturnAnswer(supabase, submission.id, kept);
	if (kept.standing === CisSubmissionStanding.accepted) await markCisReturnFiled(supabase, { organisationId, taxMonth, accountId });
	await clearFromTransactionEngine(held);
	return (await findCisReturnSubmissions(supabase, organisationId)).get(taxMonth) as CisReturnSubmission;
}

