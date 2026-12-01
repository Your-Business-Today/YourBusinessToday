import type { SupabaseClient } from '@supabase/supabase-js';
import { pickedProspectColumns, parsePickedProspectRow, type PickedProspectRow } from './pickedProspectRecord';

const pickedTable = 'picked_prospects';

/** Adds the rows not picked already; a firm picked before keeps the figures and the email it has. */
export async function insertPickedProspects(supabase: SupabaseClient, rows: Record<string, unknown>[]): Promise<void> {
	if (rows.length === 0) return;
	const { error } = await supabase.from(pickedTable).upsert(rows, { onConflict: 'company_number', ignoreDuplicates: true });
	if (error) throw error;
}

export async function getPickedProspect(supabase: SupabaseClient, companyNumber: string): Promise<PickedProspectRow | null> {
	const { data, error } = await supabase.from(pickedTable).select(pickedProspectColumns).eq('company_number', companyNumber).maybeSingle();
	if (error) throw error;
	return data === null ? null : parsePickedProspectRow(data);
}

/** The firms picked, the newest first; or only those nobody has looked for an email for yet, the longest waiting first. */
export async function readPickedRows(supabase: SupabaseClient, isNeedingEmailOnly: boolean, most: number): Promise<PickedProspectRow[]> {
	const query = supabase.from(pickedTable).select(pickedProspectColumns);
	const narrowed = isNeedingEmailOnly ? query.is('email_searched_at', null).order('picked_at') : query.order('picked_at', { ascending: false });
	const { data, error } = await narrowed.limit(most);
	if (error) throw error;
	return data.map(parsePickedProspectRow);
}

export type EmailFindingSeed = { email: string; emailSourceUrl: string };

/** Keeps what a Claude found on the firm's own pages: the address and its page, or no address and the page looked at. */
export async function recordEmailFinding(supabase: SupabaseClient, companyNumber: string, finding: EmailFindingSeed, accountId: string): Promise<void> {
	const row = { email: finding.email, email_source_url: finding.emailSourceUrl, email_searched_at: new Date().toISOString(), email_searched_by: accountId };
	const { error } = await supabase.from(pickedTable).update(row).eq('company_number', companyNumber);
	if (error) throw error;
}
