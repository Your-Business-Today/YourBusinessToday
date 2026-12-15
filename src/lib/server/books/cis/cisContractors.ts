import type { SupabaseClient } from '@supabase/supabase-js';
import { noCisContractor, type CisContractor } from '$lib/data/books/cis/cisContractor';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const cisContractorsTable = 'books_cis_contractors';

type ContractorRow = { employer_reference: string; accounts_office_reference: string; unique_taxpayer_reference: string };

/** The organisation's own CIS references, or none kept yet; none before 0452 has run. */
export async function findCisContractor(supabase: SupabaseClient, organisationId: string): Promise<CisContractor> {
	const query = supabase.from(cisContractorsTable).select('employer_reference, accounts_office_reference, unique_taxpayer_reference');
	const { data, error } = await query.eq('organisation_id', organisationId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return noCisContractor;
	if (error) throw error;
	if (data === null) return noCisContractor;
	const row = data as ContractorRow;
	return { employerReference: row.employer_reference, accountsOfficeReference: row.accounts_office_reference, uniqueTaxpayerReference: row.unique_taxpayer_reference };
}

/** Keeps the organisation's own CIS references, in place of any kept before. */
export async function keepCisContractor(supabase: SupabaseClient, organisationId: string, contractor: CisContractor): Promise<void> {
	const row = {
		organisation_id: organisationId,
		employer_reference: contractor.employerReference,
		accounts_office_reference: contractor.accountsOfficeReference,
		unique_taxpayer_reference: contractor.uniqueTaxpayerReference,
		kept_at: new Date().toISOString()
	};
	const { error } = await supabase.from(cisContractorsTable).upsert(row, { onConflict: 'organisation_id' });
	if (error) throw error;
}
