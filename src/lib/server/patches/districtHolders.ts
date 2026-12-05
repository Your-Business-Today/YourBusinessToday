import type { SupabaseClient } from '@supabase/supabase-js';

/** A postcode district and the territory that holds it; a district sits in one territory only. */
export type DistrictHolder = { outcode: string; territoryName: string };

const anotherTerritory = 'another territory';

type HolderRow = { outcode: string; patches: { name: string } | null };

/** Which of these districts a territory already holds, and which territory. */
export async function readDistrictHolders(supabase: SupabaseClient, outcodes: string[]): Promise<DistrictHolder[]> {
	if (outcodes.length === 0) return [];
	const { data, error } = await supabase.from('territory_districts').select('outcode, patches(name)').in('outcode', outcodes).order('outcode');
	if (error) throw error;
	const rows = data as unknown as HolderRow[];
	return rows.map(holderOf);
}

function holderOf(row: HolderRow): DistrictHolder {
	const { outcode, patches: territory } = row;
	return { outcode, territoryName: territory === null ? anotherTerritory : territory.name };
}

/** The sentence that refuses districts another territory holds, naming each with its territory. */
export function districtsTakenRefusal(holders: DistrictHolder[]): string {
	const named = holders.map((holder) => `${holder.outcode} is in ${holder.territoryName}`).join(', ');
	return `A district sits in one territory only: ${named}. Leave ${holders.length === 1 ? 'it' : 'them'} out and save again.`;
}
