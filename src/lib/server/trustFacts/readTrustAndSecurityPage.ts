import type { SupabaseClient } from '@supabase/supabase-js';
import type { LegalDocument } from '$lib/data/legalDocument';
import { portalsInForce } from '$lib/data/trustAndSecurity/portalProviders';
import { factsInForce } from '$lib/data/trustAndSecurity/trustFact';
import { trustAndSecurityPageFor } from '$lib/data/trustAndSecurity/trustAndSecurityPage';
import { ukClockAt } from '$lib/data/ukClock';
import { readPortalProviders } from './readPortalProviders';
import { readTrustFacts } from './readTrustFacts';

/** The trust and security page as it stands today, from the facts and each portal's providers in force, for the page and its PDF alike. */
export async function readTrustAndSecurityPage(supabase: SupabaseClient): Promise<LegalDocument> {
	const today = ukClockAt(new Date()).date;
	const facts = await readTrustFacts(supabase);
	const portals = await readPortalProviders(supabase);
	return trustAndSecurityPageFor(factsInForce(facts, today), portalsInForce(portals, today));
}
