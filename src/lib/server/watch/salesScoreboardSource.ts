import { sendDueSalesScoreboard } from '$lib/server/salesScoreboard/sendDueSalesScoreboard';
import type { WatchSource } from './watchSource';

export const salesScoreboardSourceName = 'sales_scoreboard';

/** Knocked by Vercel's crons on Monday mornings: emails the directors last week's sales scoreboard, once. */
export const salesScoreboardSource: WatchSource = {
	name: salesScoreboardSourceName,
	summary: "emails the directors last week's sales scoreboard on a Monday from 07:00 UK time, once a week",
	run: async (supabase) => {
		const sending = await sendDueSalesScoreboard(supabase, new Date());
		return { rowsWritten: sending.sentCount, resumeMarker: new Date().toISOString(), note: sending.note, isFinished: true };
	}
};
