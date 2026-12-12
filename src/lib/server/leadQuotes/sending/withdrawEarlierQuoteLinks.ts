import type { SupabaseClient } from '@supabase/supabase-js';
import { requestStandingOf, requestStandings } from '$lib/projectDocuments/signing/signingStanding';
import { signingRequestTable } from '$lib/server/documentSigning/signingRecords';
import { ukToday } from '$lib/server/documentSigning/signingCommands';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { readQuoteSendings } from './quoteSendingRecords';

async function earlierVersionIds(supabase: SupabaseClient, clientId: string, latestVersion: number): Promise<string[]> {
	const { data, error } = await supabase.from('lead_quotes').select('id').eq('client_id', clientId).lt('version', latestVersion);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data ?? []).map((row) => row.id as string);
}

/**
 * Once a new version is filed, every earlier version still waiting on the customer is withdrawn, so its link says so
 * and cannot be signed: the customer accepts only the version that stands now. Gives how many were withdrawn.
 */
export async function withdrawEarlierQuoteLinks(supabase: SupabaseClient, clientId: string, latestVersion: number, withdrawnBy: string): Promise<number> {
	const sendings = await readQuoteSendings(supabase, await earlierVersionIds(supabase, clientId, latestVersion));
	const today = ukToday();
	const open = [...sendings.values()].filter(({ request }) => requestStandingOf(request, today) === requestStandings.open);
	if (open.length === 0) return 0;
	const withdrawal = { withdrawn_at: new Date().toISOString(), withdrawn_by: withdrawnBy };
	const requestIds = open.map(({ request }) => request.id);
	const { error } = await supabase.from(signingRequestTable).update(withdrawal).in('id', requestIds).is('withdrawn_at', null);
	if (error !== null) throw error;
	return open.length;
}
