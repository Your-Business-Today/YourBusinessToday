import type { SupabaseClient } from '@supabase/supabase-js';
import { CisSubmissionStanding } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import type { CisVerification } from '$lib/data/books/cis/govTalk/cisVerification';
import { registrationFromCisResponse } from '$lib/data/books/cis/govTalk/cisVerificationAnswer';
import { GovTalkClass } from '$lib/data/books/cis/govTalk/govTalkMessage';
import { GovTalkStanding, type GovTalkAnswer } from '$lib/data/books/cis/govTalk/govTalkAnswer';
import { describeCisRegistration } from '$lib/data/books/cis/describeCisRegistration';
import { ukToday } from '$lib/data/ukClock';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { findSupplier } from '$lib/server/books/suppliers/suppliers';
import { keepCisRegistration } from '../cisRegistrations';
import { findLatestCisVerification, keepCisVerificationAnswer } from './cisVerifications';
import { clearFromTransactionEngine, keptAnswerOf, pollTransactionEngine, type KeptTransactionEngineAnswer } from './transactionEngineAnswers';

/** Whose verification HMRC is asked about: the organisation's books and the supplier. */
export type CisVerificationCheck = { organisationId: string; supplierId: unknown };

const nothingWaiting = "This subcontractor is not waiting for HMRC's answer: send them to verify first.";

/**
 * Asks the Transaction Engine for HMRC's answer to the supplier's waiting verification. The status HMRC gives is kept
 * on the register, verified today, in place of any kept before; a refusal is kept in HMRC's words. Once answered, the
 * Transaction Engine's copy is deleted, as its protocol asks.
 */
export async function checkSubcontractorVerificationWithHmrc(supabase: SupabaseClient, check: CisVerificationCheck): Promise<CisVerification> {
	const { organisationId } = check;
	const supplier = await findSupplier(supabase, organisationId, check.supplierId);
	const verification = await findLatestCisVerification(supabase, organisationId, supplier.id);
	if (verification === null || verification.standing !== CisSubmissionStanding.waiting) throw new BooksRefusal(nothingWaiting);
	const held = { messageClass: GovTalkClass.verification, correlationId: verification.correlationId };
	const answer = await pollTransactionEngine(held, verification.pollAddress);
	if (answer.standing === GovTalkStanding.acknowledged) return verification;
	const kept = await keepRegistrationFrom(supabase, organisationId, verification, answer);
	await keepCisVerificationAnswer(supabase, verification.id, kept);
	await clearFromTransactionEngine(held);
	return (await findLatestCisVerification(supabase, organisationId, supplier.id)) as CisVerification;
}

async function keepRegistrationFrom(
	supabase: SupabaseClient,
	organisationId: string,
	verification: CisVerification,
	answer: GovTalkAnswer
): Promise<KeptTransactionEngineAnswer> {
	const kept = keptAnswerOf(answer);
	if (kept.standing !== CisSubmissionStanding.accepted) return kept;
	const registration = registrationFromCisResponse(answer.bodyXml, verification.uniqueTaxpayerReference, ukToday());
	if (typeof registration === 'string') return { standing: CisSubmissionStanding.refused, hmrcAnswer: registration };
	await keepCisRegistration(supabase, organisationId, verification.supplierId, registration);
	return { ...kept, hmrcAnswer: `${describeCisRegistration(registration)}.` };
}
