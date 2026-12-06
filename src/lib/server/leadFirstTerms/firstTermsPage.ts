import { currentFirstTermsVersion } from '$lib/data/leadFirstTerms/firstTermsVersion';
import { getClient } from '$lib/server/clients/getClient';
import { readFirstTermsLink } from './readFirstTermsLinks';
import type { FirstTermsAcceptance } from '$lib/data/leadFirstTerms/firstTermsLink';
import type { SupabaseClient } from '@supabase/supabase-js';

/** What the lead's page shows: whose terms they are, which version, and the acceptance once given. */
export type FirstTermsPageView = {
	linkId: string;
	companyName: string;
	termsVersion: string;
	isVersionInForce: boolean;
	acceptance: FirstTermsAcceptance | null;
};

/** The page a token opens, read as the service since the lead is not signed in; null for a token that names no link. */
export async function readFirstTermsPage(serviceSupabase: SupabaseClient, token: string): Promise<FirstTermsPageView | null> {
	const link = await readFirstTermsLink(serviceSupabase, token);
	if (link === null) return null;
	const company = await getClient(serviceSupabase, link.clientId);
	return {
		linkId: link.id,
		companyName: company?.name ?? '',
		termsVersion: link.termsVersion,
		isVersionInForce: link.termsVersion === currentFirstTermsVersion,
		acceptance: link.acceptance
	};
}
