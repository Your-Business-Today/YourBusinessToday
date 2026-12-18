import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { parsePhoneLineRecord, phoneLineWithAgentColumns } from './phoneLineRecord';

/** Every phone line YBT holds, by line code, with who its calls may go to. */
export async function readPhoneLines(supabase: SupabaseClient): Promise<PhoneLine[]> {
	const { data, error } = await supabase.from('phone_lines').select(phoneLineWithAgentColumns).order('line_code');
	if (error) throw error;
	const rows: unknown[] = data ?? [];
	return rows.map((row) => parsePhoneLineRecord(row as Record<string, unknown>));
}
