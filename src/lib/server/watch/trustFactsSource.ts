import { ukClockAt } from '$lib/data/ukClock';
import { flagLapsedTrustFacts } from '$lib/server/trustFacts/flagLapsedTrustFacts';
import type { WatchSource } from './watchSource';

export const trustFactsSourceName = 'trust_facts';

/** Knocked by Vercel's crons each morning: puts a to-do on whoever recorded each trust and security fact that has lapsed. */
export const trustFactsSource: WatchSource = {
	name: trustFactsSourceName,
	summary: 'puts a to-do on whoever recorded each trust and security fact that has lapsed, once',
	run: async (supabase) => {
		const today = ukClockAt(new Date()).date;
		const flagged = await flagLapsedTrustFacts(supabase, today);
		const named = flagged.map((fact) => fact.key).join(', ');
		const note = flagged.length === 0 ? 'No trust fact lapsed since the last run.' : `Lapsed and flagged: ${named}.`;
		return { rowsWritten: flagged.length, resumeMarker: new Date().toISOString(), note, isFinished: true };
	}
};
