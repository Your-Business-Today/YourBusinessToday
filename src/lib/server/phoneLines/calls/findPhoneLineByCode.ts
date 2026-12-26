import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { findPhoneLineWhere } from './findPhoneLineWhere';

/** The line held under a line code, with who it rings, or null when none is. */
export async function findPhoneLineByCode(service: SupabaseClient, lineCode: string): Promise<PhoneLine | null> {
	return findPhoneLineWhere(service, 'line_code', lineCode);
}
