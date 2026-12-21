import { sendCallAlerts } from '$lib/server/phoneLines/alerts/sendCallAlerts';
import type { WatchSource } from './watchSource';

export const callAlertsSourceName = 'call_alerts';

/**
 * Knocked by Vercel's crons through the day, each a little after the call archive has read the voice agent's latest
 * calls: tells each line's company of a call that failed, and of a working day the line took no call, the same day.
 */
export const callAlertsSource: WatchSource = {
	name: callAlertsSourceName,
	summary: "tells each phone line's company the same day when a call to the line fails or the line takes no call all working day",
	run: async (supabase) => {
		const alerting = await sendCallAlerts(supabase, new Date());
		const note = [`${alerting.sentCount} alerts sent`, ...alerting.notes].join('; ');
		return { rowsWritten: alerting.sentCount, resumeMarker: '', note, isFinished: true };
	}
};
