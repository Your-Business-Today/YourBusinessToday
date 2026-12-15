import { pageNotKeptYet, type PageKeeping } from '$lib/data/businessBrainPageKeeping';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { SupabaseClient } from '@supabase/supabase-js';

/** How the organisation's page is kept, or null when it has no page by that id; not kept yet until 0460 has run. */
export async function readPageKeeping(supabase: SupabaseClient, organisationId: string, pageId: string): Promise<PageKeeping | null> {
	const { data, error } = await supabase
		.from('business_brain_pages')
		.select('owner_role, last_checked_on, retired_at, folded_into_page_id')
		.eq('id', pageId)
		.eq('organisation_id', organisationId)
		.maybeSingle();
	if (isSchemaNotYetMigrated(error)) return pageNotKeptYet;
	if (error) throw error;
	if (data === null) return null;
	return {
		ownerRole: data.owner_role as string | null,
		lastCheckedOn: data.last_checked_on as string | null,
		retiredAt: data.retired_at as string | null,
		foldedIntoPageId: data.folded_into_page_id as string | null
	};
}
