import type { SupabaseClient } from '@supabase/supabase-js';
import { approachColumns, approachTables, parseApproachRow } from './approachRecord';
import { approachStates } from '$lib/data/approaches/approachRules';
import { readLinkedNumbers } from '$lib/server/prospectLinks/readLinkGroups';
import type { ProspectApproach } from '$lib/data/approaches/approach';

/** The firm's own email, or the one written regarding it with the firms it is linked with, sent or not; null when it has none. */
export async function findFirmsEmail(supabase: SupabaseClient, companyNumber: string): Promise<ProspectApproach | null> {
	const linked = await readLinkedNumbers(supabase, companyNumber);
	const emails = supabase.from(approachTables.approaches).select(approachColumns).in('company_number', [companyNumber, ...linked]);
	const latest = emails.neq('state', approachStates.removed).order('drafted_at', { ascending: false }).limit(1);
	const { data, error } = await latest.maybeSingle();
	if (error) throw error;
	return data === null ? null : parseApproachRow(data);
}
