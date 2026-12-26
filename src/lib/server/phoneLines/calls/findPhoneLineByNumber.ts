import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { findPhoneLineWhere } from './findPhoneLineWhere';

/** The line a call was made to, found by its number, or null when YBT holds no line on that number. */
export async function findPhoneLineByNumber(service: SupabaseClient, number: string): Promise<PhoneLine | null> {
	return findPhoneLineWhere(service, 'number', number);
}
