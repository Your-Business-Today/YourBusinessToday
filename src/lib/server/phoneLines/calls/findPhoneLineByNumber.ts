import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { parsePhoneLineRecord, phoneLineColumns } from '../phoneLineRecord';

/** The line a call was made to, found by its number, or null when YBT holds no line on that number. */
export async function findPhoneLineByNumber(service: SupabaseClient, number: string): Promise<PhoneLine | null> {
	const { data, error } = await service.from('phone_lines').select(phoneLineColumns).eq('number', number).maybeSingle();
	if (error) throw error;
	return data === null ? null : parsePhoneLineRecord(data as unknown as Record<string, unknown>);
}
