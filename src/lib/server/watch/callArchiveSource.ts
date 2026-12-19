import { archiveAgentCalls } from '$lib/server/phoneLines/archive/archiveAgentCalls';
import type { WatchSource } from './watchSource';

export const callArchiveSourceName = 'call_archive';

/**
 * Knocked by Vercel's crons each morning: reads every call the voice agent still holds into the call log, well
 * inside the agent's fourteen days. Its marker is the moment the last fetch that worked read up to, so a fetch
 * that fails moves nothing and the next one names any calls lost in between as a gap.
 */
export const callArchiveSource: WatchSource = {
	name: callArchiveSourceName,
	summary: 'keeps every call the voice agent took on a client line in the call log for a year, with any calls it could not fetch named as a gap',
	run: async (supabase, start) => {
		const lastFetchedAt = start.resumeMarker === '' ? null : start.resumeMarker;
		const archiving = await archiveAgentCalls(supabase, new Date(), lastFetchedAt);
		const resumeMarker = archiving.fetchedAt ?? start.resumeMarker;
		return { rowsWritten: archiving.keptCount, resumeMarker, note: archiving.note, isFinished: archiving.fetchedAt !== null };
	}
};
