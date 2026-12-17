import type { SupabaseClient } from '@supabase/supabase-js';
import { CisSubmissionStanding } from '$lib/data/books/cis/govTalk/cisReturnSubmission';
import type { CisVerification } from '$lib/data/books/cis/govTalk/cisVerification';
import { cisVerifyEnvelopeOf } from '$lib/data/books/cis/govTalk/cisVerifyBody';
import { GovTalkClass } from '$lib/data/books/cis/govTalk/govTalkMessage';
import { taxOfficeKeysOf } from '$lib/data/books/cis/govTalk/irHeader';
import { readSubcontractorIdentity, type SubcontractorIdentity } from '$lib/data/books/cis/govTalk/subcontractorIdentity';
import { taxMonthDaysOf, taxMonthOf } from '$lib/data/books/cis/taxMonths';
import { ukToday } from '$lib/data/ukClock';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { findSupplier } from '$lib/server/books/suppliers/suppliers';
import { findCisContractor } from '../cisContractors';
import { findLatestCisVerification, keepCisVerificationSent } from './cisVerifications';
import { readTestSender, transactionEngineNotSetUp } from './transactionEngineAccess';
import { receiptRefusalOf, sendToTransactionEngine } from './transactionEngineSending';

/** Who asks HMRC to verify which supplier, with the kind of business and the references the person gives. */
export type CisVerificationRequest = { organisationId: string; supplierId: unknown; accountId: string; fields: Record<string, unknown> };

const contractorUnknown = "HMRC needs the contractor's PAYE reference, Accounts Office reference and UTR: set them on the CIS page first.";
const noReference = '';
const alreadyWaiting = 'This subcontractor is already waiting for HMRC to verify them; ask HMRC for its answer instead.';

/**
 * Sends the supplier to HMRC's Transaction Engine to verify as a subcontractor, under its name on the register, with
 * the IRmark. Keeps the sending waiting for HMRC's answer, which checkSubcontractorVerificationWithHmrc asks for; the
 * National Insurance and company numbers given are sent and never kept.
 */
export async function verifySubcontractorWithHmrc(supabase: SupabaseClient, request: CisVerificationRequest): Promise<CisVerification> {
	const { organisationId, accountId } = request;
	const sender = readTestSender();
	if (sender === null) throw new BooksRefusal(transactionEngineNotSetUp);
	const supplier = await findSupplier(supabase, organisationId, request.supplierId);
	const identity = readSubcontractorIdentity(request.fields, supplier.name);
	refuseWhen(typeof identity === 'string' ? identity : null);
	const { kind, uniqueTaxpayerReference } = identity as SubcontractorIdentity;
	const contractor = await findCisContractor(supabase, organisationId);
	const { employerReference } = contractor;
	const isContractorKnown = Object.values(contractor).every((reference) => reference !== noReference);
	refuseWhen(isContractorKnown ? null : contractorUnknown);
	const latest = await findLatestCisVerification(supabase, organisationId, supplier.id);
	const isWaiting = latest?.standing === CisSubmissionStanding.waiting;
	refuseWhen(isWaiting ? alreadyWaiting : null);
	const { endsOn } = taxMonthDaysOf(taxMonthOf(ukToday()));
	const irEnvelopeWith = (irmark: string | null) => cisVerifyEnvelopeOf(contractor, identity as SubcontractorIdentity, endsOn, irmark);
	const keys = taxOfficeKeysOf(employerReference);
	const receipt = await sendToTransactionEngine({ messageClass: GovTalkClass.verification, sender, keys, irEnvelopeWith });
	const sent = { supplierId: supplier.id, subcontractorKind: kind, uniqueTaxpayerReference, ...receipt };
	await keepCisVerificationSent(supabase, organisationId, sent, accountId);
	refuseWhen(receiptRefusalOf(receipt, `the verification of ${supplier.name}`));
	return (await findLatestCisVerification(supabase, organisationId, supplier.id)) as CisVerification;
}
