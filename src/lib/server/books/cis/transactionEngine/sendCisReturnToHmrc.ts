import type { SupabaseClient } from '@supabase/supabase-js';
import { cis300EnvelopeOf, type CisReturnDeclarations } from '$lib/data/books/cis/govTalk/cis300Body';
import { acknowledgementRefusalOf, CisSubmissionStanding, type CisReturnSubmission } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import { cisSendingRefusalOf } from '$lib/data/books/cis/govTalk/cisSendingRefusal';
import { GovTalkClass, govTalkSubmissionXmlOf } from '$lib/data/books/cis/govTalk/govTalkMessage';
import { GovTalkStanding, govTalkErrorWordsOf } from '$lib/data/books/cis/govTalk/govTalkAnswer';
import { taxOfficeKeysOf } from '$lib/data/books/cis/govTalk/irHeader';
import { describeTaxMonth, isTaxMonthOver } from '$lib/data/books/cis/taxMonths';
import { ukToday } from '$lib/data/ukClock';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { readCisReturn } from '../cisReturns';
import { findCisReturnSubmissions, keepCisReturnSent } from './cisReturnSubmissions';
import { irmarkOf } from './irmark';
import { postToTransactionEngine } from './transactionEngine';
import { readTestSender, testTransactionEngine, transactionEngineNotSetUp } from './transactionEngineAccess';

/** Who sends the return, and what they declare on sending it. */
export type CisReturnSending = { organisationId: string; taxMonth: unknown; accountId: string; declarations: CisReturnDeclarations };

/**
 * Sends a tax month's CIS300, as the books work it out, to HMRC's Transaction Engine with its IRmark, once the month
 * is over and every check HMRC would make first has passed. Keeps the sending waiting for HMRC's answer, which
 * checkCisReturnWithHmrc asks for; a message the Transaction Engine refuses at once is kept refused, in HMRC's words.
 */
export async function sendCisReturnToHmrc(supabase: SupabaseClient, sending: CisReturnSending): Promise<CisReturnSubmission> {
	const { organisationId, accountId, declarations } = sending;
	const sender = readTestSender();
	if (sender === null) throw new BooksRefusal(transactionEngineNotSetUp);
	const cisReturn = await readCisReturn(supabase, organisationId, sending.taxMonth);
	const { taxMonth, contractor } = cisReturn;
	refuseWhen(isTaxMonthOver(taxMonth, ukToday()) ? null : `${describeTaxMonth(taxMonth)} is not over yet, so its return cannot be sent.`);
	const submissions = await findCisReturnSubmissions(supabase, organisationId);
	refuseWhen(cisSendingRefusalOf(cisReturn, declarations, submissions.get(taxMonth) ?? null));
	const irmark = irmarkOf(cis300EnvelopeOf(cisReturn, declarations, null));
	const irEnvelope = cis300EnvelopeOf(cisReturn, declarations, irmark);
	const keys = taxOfficeKeysOf(contractor.employerReference);
	const xml = govTalkSubmissionXmlOf({ messageClass: GovTalkClass.monthlyReturn, sender, keys, irEnvelope });
	const answer = await postToTransactionEngine(testTransactionEngine.submitAddress, xml);
	const isRefused = answer.standing === GovTalkStanding.refused;
	const standing = isRefused ? CisSubmissionStanding.refused : CisSubmissionStanding.waiting;
	const { correlationId, pollIntervalSeconds, errors } = answer;
	const pollAddress = answer.pollAddress ?? testTransactionEngine.pollAddress;
	refuseWhen(acknowledgementRefusalOf(correlationId, pollAddress));
	const sent = { taxMonth, correlationId, pollAddress, pollIntervalSeconds, standing, hmrcAnswer: govTalkErrorWordsOf(errors), irmark, isTest: sender.isTest };
	await keepCisReturnSent(supabase, organisationId, sent, accountId);
	refuseWhen(isRefused ? `HMRC's Transaction Engine refused the return: ${sent.hmrcAnswer}` : null);
	return (await findCisReturnSubmissions(supabase, organisationId)).get(taxMonth) as CisReturnSubmission;
}
