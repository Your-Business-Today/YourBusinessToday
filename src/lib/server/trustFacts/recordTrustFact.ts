import type { SupabaseClient } from '@supabase/supabase-js';
import { validateTrustFact } from '$lib/data/trustAndSecurity/trustFactRules';
import type { TrustFact } from '$lib/data/trustAndSecurity/trustFact';
import { trustFactRow } from './trustFactRecord';

/** Keeps a fact, replacing the one held for its key, or answers the sentence saying what does not fit. */
export async function recordTrustFact(
	supabase: SupabaseClient,
	given: Record<string, string>,
	recordedBy: string
): Promise<TrustFact | string> {
	const fact = validateTrustFact(given);
	if (typeof fact === 'string') return fact;
	const { error } = await supabase.from('trust_facts').upsert(trustFactRow(fact, recordedBy));
	if (error) throw error;
	return fact;
}
