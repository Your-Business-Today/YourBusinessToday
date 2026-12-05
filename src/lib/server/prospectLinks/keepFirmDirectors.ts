import type { SupabaseClient } from '@supabase/supabase-js';
import { getDirectors } from '$lib/server/companiesHouse/getDirectors';
import { linkTables } from './linkRecord';
import type { Director } from '$lib/server/companiesHouse/directorRecord';

const pickedTable = 'picked_prospects';

/** How many firms' directors one call reads from Companies House, well inside its limit on requests. */
export const mostFirmsReadAtOnce = 20;

/** The picked firms whose directors nobody has read yet, the longest waiting first, and how many there are in all. */
export async function readFirmsAwaitingDirectors(supabase: SupabaseClient): Promise<{ companyNumbers: string[]; countWaiting: number }> {
	const waiting = supabase.from(pickedTable).select('company_number', { count: 'exact' }).is('directors_read_at', null);
	const { data, count, error } = await waiting.order('picked_at').limit(mostFirmsReadAtOnce);
	if (error) throw error;
	return { companyNumbers: data.map((row) => row.company_number as string), countWaiting: count ?? data.length };
}

/** Reads the firm's current directors from Companies House and keeps them in place of those kept before; false when Companies House did not answer. */
export async function keepFirmDirectors(supabase: SupabaseClient, companyNumber: string): Promise<boolean> {
	const directors = await getDirectors(companyNumber).catch(() => null);
	if (directors === null) return false;
	await replaceDirectors(supabase, companyNumber, directors);
	const { error } = await supabase.from(pickedTable).update({ directors_read_at: new Date().toISOString() }).eq('company_number', companyNumber);
	if (error) throw error;
	return true;
}

async function replaceDirectors(supabase: SupabaseClient, companyNumber: string, directors: Director[]): Promise<void> {
	const cleared = await supabase.from(linkTables.directors).delete().eq('company_number', companyNumber);
	if (cleared.error) throw cleared.error;
	if (directors.length === 0) return;
	const rows = directors.map(({ officerId, name }) => ({ company_number: companyNumber, officer_id: officerId, name }));
	const { error } = await supabase.from(linkTables.directors).upsert(rows, { onConflict: 'company_number,officer_id' });
	if (error) throw error;
}
