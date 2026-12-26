import type { SupabaseClient } from '@supabase/supabase-js';
import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';
import { givenText, lineCodeRefusal } from '$lib/data/phoneLines/phoneLineRules';
import { receptionistRefusals } from '$lib/data/phoneLines/receptionist/receptionistRefusals';
import { findPhoneLineId } from '../findPhoneLineId';
import { receptionistsTable } from './receptionistRecord';

/** Stops the line's receptionist answering, its calls going to voicemail, or answers the sentence saying why it could not. */
export async function stopReceptionist(supabase: SupabaseClient, given: Record<string, string>): Promise<{ lineCode: string } | string> {
	const lineCode = givenText(given, phoneLineFields.lineCode);
	const refusal = lineCodeRefusal(lineCode);
	if (refusal !== null) return refusal;
	const lineId = await findPhoneLineId(supabase, lineCode);
	if (lineId === null) return phoneLineRefusals.lineNotHeld;
	const { data, error } = await supabase.from(receptionistsTable).update({ is_answering: false }).eq('phone_line_id', lineId).select('phone_line_id');
	if (error) throw error;
	return (data ?? []).length > 0 ? { lineCode } : receptionistRefusals.noneOnTheLine;
}
