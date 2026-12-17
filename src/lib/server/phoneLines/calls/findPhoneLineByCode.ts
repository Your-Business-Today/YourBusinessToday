import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { parsePhoneLineRecord, phoneLineColumns } from '../phoneLineRecord';

/** The line held under a line code, with who it rings, or null when none is. */
export async function findPhoneLineByCode(service: SupabaseClient, lineCode: string): Promise<PhoneLine | null> {
	const { data, error } = await service.from('phone_lines').select(phoneLineColumns).eq('line_code', lineCode).maybeSingle();
	if (error) throw error;
	return data === null ? null : parsePhoneLineRecord(data as unknown as Record<string, unknown>);
}
