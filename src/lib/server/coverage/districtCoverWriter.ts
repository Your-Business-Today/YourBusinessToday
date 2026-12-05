import type { SupabaseClient } from '@supabase/supabase-js';
import { wholeTerritory } from '$lib/data/coverage/coverAsk';
import { isNarrowedScreen, type CashScreen } from '$lib/server/cashScreens/cashScreenRecord';
import type { QueuedDistrict } from '$lib/data/coverage/coverQueue';

const districtsTable = 'territory_districts';
const queuedColumns = 'outcode, territory_id, cover_started_at, covered_at, cover_asked_at, cover_position, patches(name)';

type QueuedRow = { outcode: string; territory_id: string; cover_started_at: string | null; covered_at: string | null; cover_asked_at: string | null; cover_position: number | null; patches: { name: string } | null };

/** Every district of every territory, with where its read stands. */
export async function readQueuedDistricts(supabase: SupabaseClient): Promise<QueuedDistrict[]> {
	const { data, error } = await supabase.from(districtsTable).select(queuedColumns);
	if (error) throw error;
	return (data as unknown as QueuedRow[]).map(parseQueuedDistrict);
}

function parseQueuedDistrict(row: QueuedRow): QueuedDistrict {
	const territory = row.patches;
	return {
		outcode: row.outcode,
		territoryId: row.territory_id,
		territoryName: territory?.name ?? '',
		coverStartedAt: row.cover_started_at,
		coveredAt: row.covered_at,
		coverAskedAt: row.cover_asked_at,
		coverPosition: row.cover_position
	};
}

export async function markCoverStarted(supabase: SupabaseClient, outcode: string): Promise<void> {
	const { error } = await supabase.from(districtsTable).update({ cover_started_at: new Date().toISOString() }).eq('outcode', outcode);
	if (error) throw error;
}

/**
 * A finished screen of every trade covers its ground: its one district, or every district of its territory when it
 * names none. A screen narrowed to a sector or a trade covers no district.
 */
export async function markCovered(supabase: SupabaseClient, screen: CashScreen): Promise<void> {
	if (isNarrowedScreen(screen)) return;
	const covering = supabase.from(districtsTable).update({ covered_at: new Date().toISOString() }).eq('territory_id', screen.patchId);
	const { error } = await (screen.outcode === wholeTerritory ? covering : covering.eq('outcode', screen.outcode));
	if (error) throw error;
}

/** Stamps the districts asked for, a whole territory when the district is left empty, and answers which they were. */
export async function askForCover(supabase: SupabaseClient, territoryId: string, outcode: string): Promise<string[]> {
	const asking = supabase.from(districtsTable).update({ cover_asked_at: new Date().toISOString() }).eq('territory_id', territoryId);
	const { data, error } = await (outcode === wholeTerritory ? asking : asking.eq('outcode', outcode)).select('outcode');
	if (error) throw error;
	return (data ?? []).map((row) => row.outcode as string);
}

/** Keeps the reading order whole: each district takes the place it holds in the list given. */
export async function saveReadingOrder(supabase: SupabaseClient, outcodes: string[]): Promise<void> {
	const { error } = await supabase.rpc('set_cover_order', { ordered_outcodes: outcodes });
	if (error) throw error;
}
