import type { SupabaseClient } from '@supabase/supabase-js';
import type { LatestQuote, RegisterQuote } from '$lib/data/quotes/registerQuote';
import { quoteStandingOf } from '$lib/data/quotes/quoteStanding';
import { ukToday } from '$lib/server/documentSigning/signingCommands';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { readQuoteSendings } from './sending/quoteSendingRecords';

type QuoteRow = { id: string; client_id: string; version: number; title: string; filed_at: string };

/** Every company on the organisation's register, by name, each with its latest quote. */
export async function listRegisterQuotes(supabase: SupabaseClient, organisationId: string): Promise<RegisterQuote[]> {
	const { data: clients, error } = await supabase.from('clients').select('id, name').eq('kept_by_organisation_id', organisationId).order('name');
	if (error) throw error;
	const companies = (clients ?? []) as { id: string; name: string }[];
	const latest = await findLatestQuotes(supabase, companies.map(({ id }) => id));
	return companies.map(({ id, name }) => ({ clientId: id, clientName: name, latest: latest.get(id) ?? null }));
}

async function findLatestQuotes(supabase: SupabaseClient, clientIds: string[]): Promise<Map<string, LatestQuote>> {
	const latest = new Map<string, LatestQuote>();
	if (clientIds.length === 0) return latest;
	const { data, error } = await supabase
		.from('lead_quotes')
		.select('id, client_id, version, title, filed_at')
		.in('client_id', clientIds)
		.order('version', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return latest;
	if (error) throw error;
	const rows = latestRowsOf((data ?? []) as QuoteRow[]);
	const sendings = await readQuoteSendings(supabase, rows.map(({ id }) => id));
	const today = ukToday();
	for (const { id, client_id: clientId, version, title, filed_at: filedAt } of rows) {
		const sending = sendings.get(id);
		const standing = quoteStandingOf(sending === undefined ? null : sending.request, today);
		latest.set(clientId, { version, title, filedAt, standing });
	}
	return latest;
}

function latestRowsOf(rowsLatestFirst: QuoteRow[]): QuoteRow[] {
	const latestByClient = new Map<string, QuoteRow>();
	for (const row of rowsLatestFirst) if (!latestByClient.has(row.client_id)) latestByClient.set(row.client_id, row);
	return [...latestByClient.values()];
}
