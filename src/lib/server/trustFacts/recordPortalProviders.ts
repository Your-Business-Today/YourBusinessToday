import type { SupabaseClient } from '@supabase/supabase-js';
import type { PortalProviders } from '$lib/data/trustAndSecurity/portalProviders';
import { portalProvidersRefusals, validatePortalProviders } from '$lib/data/trustAndSecurity/portalProvidersRules';
import { portalProvidersRow } from './portalProvidersRecord';
import { readPortalsInUse } from './readPortalProviders';

/** Keeps a running portal's own providers, replacing those held for it, or answers the sentence saying what does not fit. */
export async function recordPortalProviders(
	supabase: SupabaseClient,
	given: Record<string, string>,
	recordedBy: string
): Promise<PortalProviders | string> {
	const providers = validatePortalProviders(given);
	if (typeof providers === 'string') return providers;
	const portals = await readPortalsInUse(supabase);
	const isPortalInUse = portals.some((portal) => portal.projectId === providers.projectId);
	if (!isPortalInUse) return portalProvidersRefusals.notAPortal;
	const { error } = await supabase.from('portal_providers').upsert(portalProvidersRow(providers, recordedBy));
	if (error) throw error;
	return providers;
}
