import { domainCloudOf } from '$lib/data/domainCloud/domainCloudOf';
import { organisationDomainOf } from './organisationDomainOf';
import { readDomainPages } from './readDomainPages';
import type { DomainCloud } from '$lib/data/domainCloud/domainCloud';
import type { SupabaseClient } from '@supabase/supabase-js';

const emptyCloud: DomainCloud = { words: [], areaCount: 0 };

/** The organisation's filed domain drawn as its word cloud, with no words while nothing is filed. */
export async function readDomainCloud(supabase: SupabaseClient, organisationId: string): Promise<DomainCloud> {
	const domain = organisationDomainOf(await readDomainPages(supabase, { organisationId, projectId: null }));
	if (domain === null) return emptyCloud;
	return domainCloudOf(domain);
}
