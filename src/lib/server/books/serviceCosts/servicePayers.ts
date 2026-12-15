import type { SupabaseClient } from '@supabase/supabase-js';
import type { ServiceKey } from '$lib/data/books/serviceCosts/registerServices';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const servicePayersTable = 'books_service_payers';

type ServicePayerRow = { service_key: ServiceKey; payer_organisation_id: string };

/** The company that should pay each service, by the service; none before 0465 has run. */
export async function findServicePayers(supabase: SupabaseClient, organisationId: string): Promise<Map<ServiceKey, string>> {
	const payers = new Map<ServiceKey, string>();
	const { data, error } = await supabase.from(servicePayersTable).select('service_key, payer_organisation_id').eq('organisation_id', organisationId);
	if (isSchemaNotYetMigrated(error)) return payers;
	if (error) throw error;
	(data as ServicePayerRow[]).forEach((row) => payers.set(row.service_key, row.payer_organisation_id));
	return payers;
}

/** Keeps the company that should pay for a service, in place of any kept before. */
export async function keepServicePayer(supabase: SupabaseClient, organisationId: string, service: ServiceKey, payerOrganisationId: string, accountId: string): Promise<void> {
	const row = { organisation_id: organisationId, service_key: service, payer_organisation_id: payerOrganisationId, set_by: accountId, set_at: new Date().toISOString() };
	const { error } = await supabase.from(servicePayersTable).upsert(row, { onConflict: 'organisation_id, service_key' });
	if (error) throw error;
}
