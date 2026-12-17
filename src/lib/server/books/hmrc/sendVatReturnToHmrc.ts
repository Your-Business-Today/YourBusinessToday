import type { SupabaseClient } from '@supabase/supabase-js';
import type { FraudPreventionFacts } from '$lib/data/books/hmrc/fraudPreventionHeaders';
import { openObligationFor, type VatObligation } from '$lib/data/books/hmrc/vatObligation';
import { vatReceiptFromHmrc, vatReturnDeclarationOf, type HmrcReceipt } from '$lib/data/books/hmrc/vatSubmission';
import { vatPeriodFilingRefusal, type VatPeriod } from '$lib/data/books/vatReturn/vatPeriod';
import { BooksRefusal, refuseWhen } from '../booksRefusal';
import { markVatReturnFiled } from '../vatReturn/markVatReturnFiled';
import { readVatReturn, type VatReturnReading } from '../vatReturn/vatReturnReading';
import { hmrcVatCallFor } from './hmrcVatCall';
import { sendHmrcVatReturn } from './hmrcVatReturnApi';
import { findVatObligations, markVatObligationFulfilled } from './vatObligations';
import { keepVatSubmission } from './vatSubmissions';

/** Who sends the return, and whether they ticked HMRC's declaration that it is true and complete. */
export type VatSender = { accountId: string; isDeclarationAgreed: boolean };

const notDeclared = "HMRC takes a return only once the person sending it agrees HMRC's declaration that it is true and complete.";

/**
 * Sends the period's nine boxes, as the ledger stands, to HMRC under the period key of its open obligation, then marks
 * the return filed, which locks the period, and keeps HMRC's receipt beside it. Everything that could refuse is checked
 * before HMRC is called, so a return HMRC accepts is always marked filed.
 */
export async function sendVatReturnToHmrc(
	supabase: SupabaseClient,
	organisationId: string,
	period: { start: unknown; end: unknown },
	facts: FraudPreventionFacts,
	sender: VatSender,
	today: string
): Promise<VatReturnReading> {
	refuseWhen(sender.isDeclarationAgreed ? null : notDeclared);
	const { period: checked, boxes, filed } = await readVatReturn(supabase, organisationId, period.start, period.end);
	refuseWhen(filed === null ? null : `The return for ${checked.start} to ${checked.end} is already filed: HMRC is never sent a period twice.`);
	refuseWhen(vatPeriodFilingRefusal(checked, today));
	const obligation = await openObligationOn(supabase, organisationId, checked);
	const call = await hmrcVatCallFor(supabase, organisationId, facts);
	const given = await sendHmrcVatReturn(call, vatReturnDeclarationOf(obligation.periodKey, boxes));
	const reading = await markVatReturnFiled(supabase, organisationId, checked, sender, today);
	await keepReceipt(supabase, organisationId, { reading, obligation, given, sender, today });
	return reading;
}

async function openObligationOn(supabase: SupabaseClient, organisationId: string, period: VatPeriod): Promise<VatObligation> {
	const open = openObligationFor(await findVatObligations(supabase, organisationId), period);
	if (open !== null) return open;
	throw new BooksRefusal(
		`HMRC holds no open obligation for ${period.start} to ${period.end} in the books: press Read from HMRC on the VAT page, ` +
			'then send the period HMRC expects.'
	);
}

type Accepted = { reading: VatReturnReading; obligation: VatObligation; given: HmrcReceipt; sender: VatSender; today: string };

async function keepReceipt(supabase: SupabaseClient, organisationId: string, accepted: Accepted): Promise<void> {
	const { reading, obligation, given, sender, today } = accepted;
	const { periodKey } = obligation;
	await markVatObligationFulfilled(supabase, organisationId, periodKey, today);
	const receipt = vatReceiptFromHmrc(given);
	if (typeof receipt === 'string') throw new BooksRefusal(`HMRC accepted the return and it is marked filed, but its receipt cannot be kept: ${receipt}`);
	const { filed } = reading;
	if (filed === null) return;
	await keepVatSubmission(supabase, organisationId, { vatReturnId: filed.id, periodKey, receipt }, sender.accountId);
}
