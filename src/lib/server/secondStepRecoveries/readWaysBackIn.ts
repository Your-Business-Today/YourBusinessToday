import { parseWayBackIn, wayBackInColumns, type WayBackIn } from '$lib/data/secondStep/wayBackIn';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Every way back in asked for, newest first: the ones waiting on an administrator and the trail of those confirmed. */
export async function readWaysBackIn(supabase: SupabaseClient): Promise<WayBackIn[]> {
	const { data, error } = await supabase
		.from('second_step_recoveries')
		.select(wayBackInColumns)
		.order('asked_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data.map(parseWayBackIn);
}
