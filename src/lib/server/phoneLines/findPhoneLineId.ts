import type { SupabaseClient } from '@supabase/supabase-js';

/** The id of the line held under a line code, or null when none is. */
export async function findPhoneLineId(supabase: SupabaseClient, lineCode: string): Promise<string | null> {
	const { data, error } = await supabase.from('phone_lines').select('id').eq('line_code', lineCode).maybeSingle();
	if (error) throw error;
	return data === null ? null : String(data.id);
}
