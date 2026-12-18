import type { SupabaseClient } from '@supabase/supabase-js';
import type { TrustFact } from '$lib/data/trustAndSecurity/trustFact';
import { parseTrustFactRecord, trustFactColumns } from './trustFactRecord';

/** Every fact YBT's records hold for the trust and security page, lapsed or not; none before 0333 has run. */
export async function readTrustFacts(supabase: SupabaseClient): Promise<TrustFact[]> {
	const { data, error } = await supabase.from('trust_facts').select(trustFactColumns).order('key');
	if (error) throw error;
	const facts = (data ?? []).map((row) => parseTrustFactRecord(row as Record<string, unknown>));
	return facts.filter((fact) => fact !== null);
}
