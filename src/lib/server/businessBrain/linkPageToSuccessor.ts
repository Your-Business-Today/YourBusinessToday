import { supersededLinkKind } from '$lib/data/businessBrainDomainRules';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Links a page that has left to the page that took its knowledge in; linking twice changes nothing. */
export async function linkPageToSuccessor(supabase: SupabaseClient, organisationId: string, fromPageId: string, toPageId: string): Promise<void> {
	const link = { organisation_id: organisationId, from_page_id: fromPageId, to_page_id: toPageId, link_kind: supersededLinkKind };
	const linking = { onConflict: 'from_page_id,to_page_id,link_kind', ignoreDuplicates: true };
	const { error } = await supabase.from('business_brain_page_links').upsert(link, linking);
	if (error) throw error;
}
