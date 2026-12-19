import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';

const waitingToGo = [approachStates.drafted, approachStates.failed];

/** The place of each email waiting to go that has been given one, by the firm it is addressed to. Empty until the column exists. */
export async function readReadyRanks(supabase: SupabaseClient): Promise<Map<string, number>> {
	const placed = supabase.from(approachTables.approaches).select('company_number, ready_rank').in('state', waitingToGo).not('ready_rank', 'is', null);
	const { data, error } = await placed;
	if (await isWaitingOnMigration(error, 'readReadyRanks')) return new Map();
	if (error) throw error;
	return new Map(data.map((row) => [row.company_number as string, Number(row.ready_rank)]));
}

/** Writes the whole order in one statement: each email waiting to go takes the place its firm holds in the list. */
export async function writeRankOrder(supabase: SupabaseClient, emailOrder: string[]): Promise<void> {
	const { error } = await supabase.rpc('rank_ready_approaches', { ranked_company_numbers: emailOrder });
	if (error) throw error;
}
