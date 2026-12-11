import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { noTaxRegistrations, type PayePayments, type TaxRegistrations, type VatPeriods } from '$lib/data/companyDeadlines/taxRegistrations';
import type { SupabaseClient } from '@supabase/supabase-js';

const registrationsTable = 'company_tax_registrations';

/** What the organisation is registered for; nothing until its people say, or until migration 0338 has run. */
export async function findTaxRegistrations(supabase: SupabaseClient, organisationId: string): Promise<TaxRegistrations> {
	const { data, error } = await supabase.from(registrationsTable).select('vat_periods, paye_payments, is_cis_contractor').eq('organisation_id', organisationId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return noTaxRegistrations;
	if (error) throw error;
	if (data === null) return noTaxRegistrations;
	return { vatPeriods: data.vat_periods as VatPeriods, payePayments: data.paye_payments as PayePayments, isCisContractor: Boolean(data.is_cis_contractor) };
}

/** Keeps registrations already checked by validateTaxRegistrations, with who set them. */
export async function keepTaxRegistrations(supabase: SupabaseClient, organisationId: string, registrations: TaxRegistrations, accountId: string): Promise<void> {
	const row = {
		organisation_id: organisationId,
		vat_periods: registrations.vatPeriods,
		paye_payments: registrations.payePayments,
		is_cis_contractor: registrations.isCisContractor,
		updated_by: accountId,
		updated_at: new Date().toISOString()
	};
	const { error } = await supabase.from(registrationsTable).upsert(row);
	if (error) throw error;
}
