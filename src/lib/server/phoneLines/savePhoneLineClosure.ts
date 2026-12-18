import type { SupabaseClient } from '@supabase/supabase-js';
import { validatePhoneLineClosure, type PhoneLineClosureGiven } from '$lib/data/phoneLines/closureRules';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';
import { findPhoneLineId } from './findPhoneLineId';

/** Closes a line for some days, so the voice agent answers every call on them, or answers the sentence saying what does not fit. */
export async function savePhoneLineClosure(
	supabase: SupabaseClient,
	given: Record<string, string>
): Promise<PhoneLineClosureGiven | string> {
	const closure = validatePhoneLineClosure(given);
	if (typeof closure === 'string') return closure;
	const phoneLineId = await findPhoneLineId(supabase, closure.lineCode);
	if (phoneLineId === null) return phoneLineRefusals.lineNotHeld;
	const row = { phone_line_id: phoneLineId, first_day: closure.firstDay, last_day: closure.lastDay, reason: closure.reason };
	const { error } = await supabase.from('phone_line_closures').insert(row);
	if (error) throw error;
	return closure;
}
