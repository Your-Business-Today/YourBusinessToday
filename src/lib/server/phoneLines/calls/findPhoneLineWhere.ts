import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { parsePhoneLineRecord, phoneLineColumns } from '../phoneLineRecord';

/** The one line whose column holds a value, with who it rings, or null when none does. */
export async function findPhoneLineWhere(service: SupabaseClient, column: string, value: string): Promise<PhoneLine | null> {
	const { data, error } = await service.from('phone_lines').select(phoneLineColumns).eq(column, value).maybeSingle();
	if (error) throw error;
	return data === null ? null : parsePhoneLineRecord(data as unknown as Record<string, unknown>);
}
