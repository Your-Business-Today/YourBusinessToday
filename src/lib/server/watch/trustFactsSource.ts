import { ukClockAt } from '$lib/data/ukClock';
import { flagLapsedPortalProviders } from '$lib/server/trustFacts/flagLapsedPortalProviders';
import { flagLapsedTrustFacts } from '$lib/server/trustFacts/flagLapsedTrustFacts';
import type { WatchSource } from './watchSource';

export const trustFactsSourceName = 'trust_facts';

/** Knocked by Vercel's crons each morning: puts a to-do on whoever recorded each trust and security fact, or portal’s providers, that has lapsed. */
export const trustFactsSource: WatchSource = {
	name: trustFactsSourceName,
	summary: 'puts a to-do on whoever recorded each trust and security fact, or portal’s providers, that has lapsed, once',
	run: async (supabase) => {
		const today = ukClockAt(new Date()).date;
		const facts = await flagLapsedTrustFacts(supabase, today);
		const portals = await flagLapsedPortalProviders(supabase, today);
		const flagged = [...facts.map((fact) => fact.key), ...portals.map((portal) => `${portal.portalName}’s providers`)];
		const named = flagged.join(', ');
		const note = flagged.length === 0 ? 'No trust fact lapsed since the last run.' : `Lapsed and flagged: ${named}.`;
		return { rowsWritten: flagged.length, resumeMarker: new Date().toISOString(), note, isFinished: true };
	}
};
