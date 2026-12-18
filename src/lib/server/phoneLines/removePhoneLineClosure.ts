import type { SupabaseClient } from '@supabase/supabase-js';
import { closureIdOf } from '$lib/data/phoneLines/closureRules';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';

/** Opens a line again on days it was closed for; why it was closed, or the sentence saying why not. */
export async function removePhoneLineClosure(supabase: SupabaseClient, given: Record<string, string>): Promise<{ reason: string } | string> {
	const closureId = closureIdOf(given);
	if (closureId === null) return phoneLineRefusals.closureNotKnown;
	const { data, error } = await supabase.from('phone_line_closures').delete().eq('id', closureId).select('reason');
	if (error) throw error;
	const removed = (data ?? [])[0];
	if (removed === undefined) return phoneLineRefusals.closureNotKnown;
	return { reason: String(removed.reason) };
}
