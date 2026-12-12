import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

/** A company on the register, with its latest quote's version, title and filing time, or none when it has no quote yet. */
export type RegisterQuote = { clientId: string; clientName: string; latest: { version: number; title: string; filedAt: string } | null };

type QuoteRow = { client_id: string; version: number; title: string; filed_at: string };

/** Every company on the organisation's register, by name, each with its latest quote. */
export async function listRegisterQuotes(supabase: SupabaseClient, organisationId: string): Promise<RegisterQuote[]> {
	const { data: clients, error } = await supabase.from('clients').select('id, name').eq('kept_by_organisation_id', organisationId).order('name');
	if (error) throw error;
	const companies = (clients ?? []) as { id: string; name: string }[];
	const latest = await findLatestQuotes(supabase, companies.map(({ id }) => id));
	return companies.map(({ id, name }) => ({ clientId: id, clientName: name, latest: latest.get(id) ?? null }));
}

async function findLatestQuotes(supabase: SupabaseClient, clientIds: string[]): Promise<Map<string, RegisterQuote['latest']>> {
	const latest = new Map<string, RegisterQuote['latest']>();
	if (clientIds.length === 0) return latest;
	const { data, error } = await supabase
		.from('lead_quotes')
		.select('client_id, version, title, filed_at')
		.in('client_id', clientIds)
		.order('version', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return latest;
	if (error) throw error;
	for (const row of (data ?? []) as QuoteRow[]) {
		if (latest.has(row.client_id)) continue;
		latest.set(row.client_id, { version: row.version, title: row.title, filedAt: row.filed_at });
	}
	return latest;
}
