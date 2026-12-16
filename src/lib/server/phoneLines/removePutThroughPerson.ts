import type { SupabaseClient } from '@supabase/supabase-js';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';
import { putThroughIdOf } from '$lib/data/phoneLines/putThroughRules';

/** Takes someone off a line, so callers are no longer put through to them; their name, or the sentence saying why not. */
export async function removePutThroughPerson(
	supabase: SupabaseClient,
	given: Record<string, string>
): Promise<{ name: string } | string> {
	const putThroughId = putThroughIdOf(given);
	if (putThroughId === null) return phoneLineRefusals.putThroughNotKnown;
	const { data, error } = await supabase.from('phone_line_put_throughs').delete().eq('id', putThroughId).select('name');
	if (error) throw error;
	const removed = (data ?? [])[0];
	if (removed === undefined) return phoneLineRefusals.putThroughNotKnown;
	return { name: String(removed.name) };
}
