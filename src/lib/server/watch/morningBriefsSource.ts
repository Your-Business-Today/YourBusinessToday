import { sendDueMorningBriefs } from '$lib/server/morningBrief/sendDueMorningBriefs';
import type { WatchSource } from './watchSource';

export const morningBriefsSourceName = 'morning_briefs';

/** Knocked by Vercel's crons each morning: emails each reader who chose it their organisation's morning brief, once a day. */
export const morningBriefsSource: WatchSource = {
	name: morningBriefsSourceName,
	summary: "emails each reader who chose it their organisation's morning brief from 07:00 UK time, once a day, read as they may see it",
	run: async (supabase) => {
		const sending = await sendDueMorningBriefs(supabase, new Date());
		return { rowsWritten: sending.sentCount, resumeMarker: new Date().toISOString(), note: sending.note, isFinished: true };
	}
};
