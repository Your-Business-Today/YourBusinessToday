import type { SupabaseClient } from '@supabase/supabase-js';
import type { CisRegistration } from '$lib/data/books/cis/cisRegistration';
import type { CisDeductionStatus } from '$lib/data/books/cis/cisRegistrationRules';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const cisSubcontractorsTable = 'books_cis_subcontractors';

type RegistrationRow = {
	supplier_id: string;
	unique_taxpayer_reference: string;
	verification_number: string;
	deduction_status: CisDeductionStatus;
	verified_on: string;
};

const registrationColumns = 'supplier_id, unique_taxpayer_reference, verification_number, deduction_status, verified_on';

const fromRegistrationRow = (row: RegistrationRow): CisRegistration => ({
	uniqueTaxpayerReference: row.unique_taxpayer_reference,
	verificationNumber: row.verification_number,
	deductionStatus: row.deduction_status,
	verifiedOn: row.verified_on
});

/** Each subcontractor's CIS standing by its supplier's id; none before 0450 has run. */
export async function findCisRegistrations(supabase: SupabaseClient, organisationId: string): Promise<Map<string, CisRegistration>> {
	const registrations = new Map<string, CisRegistration>();
	const { data, error } = await supabase.from(cisSubcontractorsTable).select(registrationColumns).eq('organisation_id', organisationId);
	if (isSchemaNotYetMigrated(error)) return registrations;
	if (error) throw error;
	(data as RegistrationRow[]).forEach((row) => registrations.set(row.supplier_id, fromRegistrationRow(row)));
	return registrations;
}

/** Keeps a subcontractor's CIS standing, in place of any kept before. */
export async function keepCisRegistration(supabase: SupabaseClient, organisationId: string, supplierId: string, registration: CisRegistration): Promise<void> {
	const row = {
		supplier_id: supplierId,
		organisation_id: organisationId,
		unique_taxpayer_reference: registration.uniqueTaxpayerReference,
		verification_number: registration.verificationNumber,
		deduction_status: registration.deductionStatus,
		verified_on: registration.verifiedOn,
		kept_at: new Date().toISOString()
	};
	const { error } = await supabase.from(cisSubcontractorsTable).upsert(row, { onConflict: 'supplier_id' });
	if (error) throw error;
}
