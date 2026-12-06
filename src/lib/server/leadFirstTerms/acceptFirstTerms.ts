import { firstTermsLinksTable } from './firstTermsLinkRecord';
import type { FirstTermsAcceptanceGiven } from '$lib/data/leadFirstTerms/firstTermsAcceptanceRules';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Keeps the lead's acceptance on its link, as the service since the lead is not signed in. A link already accepted
 * keeps its first acceptance: answers false when someone accepted it a moment before.
 */
export async function acceptFirstTerms(serviceSupabase: SupabaseClient, linkId: string, given: FirstTermsAcceptanceGiven): Promise<boolean> {
	const row = { accepted_name: given.acceptedName, accepted_role: given.acceptedRole, accepted_at: new Date().toISOString() };
	const { data, error } = await serviceSupabase.from(firstTermsLinksTable).update(row).eq('id', linkId).is('accepted_at', null).select('id');
	if (error) throw error;
	return data.length > 0;
}
