import type { SupabaseClient } from '@supabase/supabase-js';
import type { VatPaymentIndicator, VatSubmissionReceipt } from '$lib/data/books/hmrc/vatSubmission';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

const submissionsTable = 'books_vat_submissions';

/** A return HMRC accepted: the filed return it is, the period key it went under and HMRC's receipt. */
export type VatSubmission = { vatReturnId: string; periodKey: string; receipt: VatSubmissionReceipt };

type SubmissionRow = {
	vat_return_id: string;
	period_key: string;
	processing_date: string;
	form_bundle_number: string;
	charge_ref_number: string | null;
	payment_indicator: VatPaymentIndicator | null;
};

/** Every return of the organisation's that HMRC accepted; none before the table's migration has run. */
export async function findVatSubmissions(supabase: SupabaseClient, organisationId: string): Promise<VatSubmission[]> {
	const { data, error } = await supabase.from(submissionsTable).select('*').eq('organisation_id', organisationId);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data as SubmissionRow[]).map(fromSubmissionRow);
}

/** HMRC's receipt for each of the organisation's returns it accepted, by the filed return's id. */
export async function findVatReceipts(supabase: SupabaseClient, organisationId: string): Promise<Map<string, VatSubmissionReceipt>> {
	const submissions = await findVatSubmissions(supabase, organisationId);
	return new Map(submissions.map((submission) => [submission.vatReturnId, submission.receipt]));
}

/** Keeps HMRC's receipt beside the return it was given for, with who sent it. */
export async function keepVatSubmission(supabase: SupabaseClient, organisationId: string, submission: VatSubmission, submittedBy: string): Promise<void> {
	const { vatReturnId, periodKey, receipt } = submission;
	const row = {
		vat_return_id: vatReturnId,
		organisation_id: organisationId,
		period_key: periodKey,
		processing_date: receipt.processingDate,
		form_bundle_number: receipt.formBundleNumber,
		charge_ref_number: receipt.chargeRefNumber,
		payment_indicator: receipt.paymentIndicator,
		submitted_by: submittedBy
	};
	const { error } = await supabase.from(submissionsTable).upsert(row, { onConflict: 'vat_return_id' });
	if (error !== null) throw error;
}

function fromSubmissionRow(row: SubmissionRow): VatSubmission {
	const { vat_return_id, period_key, processing_date, form_bundle_number, charge_ref_number, payment_indicator } = row;
	const receipt = { processingDate: processing_date, formBundleNumber: form_bundle_number, chargeRefNumber: charge_ref_number, paymentIndicator: payment_indicator };
	return { vatReturnId: vat_return_id, periodKey: period_key, receipt };
}
