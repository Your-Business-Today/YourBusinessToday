import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { parsePhoneLineRecord, phoneLineColumns } from './phoneLineRecord';

/** Every phone line YBT holds, by line code, with who its calls may go to; none before 0481 has run. */
export async function readPhoneLines(supabase: SupabaseClient): Promise<PhoneLine[]> {
	const { data, error } = await supabase.from('phone_lines').select(phoneLineColumns).order('line_code');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const rows: unknown[] = data ?? [];
	return rows.map((row) => parsePhoneLineRecord(row as Record<string, unknown>));
}
