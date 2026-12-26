import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { findPhoneLineWhere } from './findPhoneLineWhere';

/** The line held under its id, with who it rings, or null when none is. */
export async function findPhoneLineById(service: SupabaseClient, lineId: string): Promise<PhoneLine | null> {
	return findPhoneLineWhere(service, 'id', lineId);
}
