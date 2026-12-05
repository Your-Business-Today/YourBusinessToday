import type { SupabaseClient } from '@supabase/supabase-js';
import { describeSending } from '$lib/data/approaches/describeSending';
import { emailOrderOf } from '$lib/data/approachRanking/readyOrder';
import { readApproachSending } from './approachSending';
import { readLinedUp } from '$lib/server/approachLineUp/lineUpWriter';
import { readReadyOrder } from '$lib/server/approachRanking/readReadyOrder';
import { readSendableDrafts } from './approachWriter';
import { readTodaysSending } from './readTodaysSending';
import { roomLeftToday } from '$lib/data/approaches/sendingWarmUp';
import { sendApproaches } from './sendApproaches';
import { sendingHoursInWords, sendingsLeftAt, shareForThisSending } from '$lib/data/approaches/sendingHours';
import { ukClockAt } from '$lib/data/ukClock';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';

const noMarker = '';
const outsideHours = `Approach emails go ${sendingHoursInWords}; nothing goes outside those hours.`;
const nothingDue = 'Nothing is due this hour: no email is lined up with room left today, and automatic sending is off.';
const nobodyToSendAs = 'The emails lined up have nobody to go in the name of: whoever lined them up has left. Line them up again on the Pipeline.';

function quiet(note: string): WatchOutcome {
	return { rowsWritten: 0, resumeMarker: noMarker, note, isFinished: true };
}

/** What is due, by the firm each email is addressed to: the lined up emails in ranked order, then, with automatic sending on, the rest of Ready to send. */
function dueInOrder(emailOrder: string[], linedUp: Map<string, string | null>, isAutomatic: boolean): string[] {
	const linedUpFirst = emailOrder.filter((emailedFirm) => linedUp.has(emailedFirm));
	if (!isAutomatic) return linedUpFirst;
	return [...linedUpFirst, ...emailOrder.filter((emailedFirm) => !linedUp.has(emailedFirm))];
}

/**
 * The hourly sending. In each sending hour of a working day it sends this hour's share of what is due: the emails a
 * person lined up, in ranked order, and after them every other email ready when an administrator has switched
 * automatic sending on. The share spreads what can still go today over the sendings left, so the day's limit is
 * never passed. Each goes in the name of whoever lined it up, or of whoever switched automatic sending on.
 */
export async function sendDueApproaches(supabase: SupabaseClient, now: Date = new Date()): Promise<WatchOutcome> {
	const sendingsLeft = sendingsLeftAt(ukClockAt(now));
	if (sendingsLeft === 0) return quiet(outsideHours);
	const [sending, ready, linedUp, today] = await Promise.all([readApproachSending(supabase), readReadyOrder(supabase), readLinedUp(supabase), readTodaysSending(supabase)]);
	const isAutomatic = sending.isAutomatic && sending.switchedBy !== null;
	const due = dueInOrder(emailOrderOf(ready), linedUp, isAutomatic);
	const share = shareForThisSending(due.length, roomLeftToday(today.limit, today.sentToday), sendingsLeft);
	if (share === 0) return quiet(nothingDue);
	const [firstDue] = due;
	const sender = linedUp.get(firstDue) ?? sending.switchedBy;
	if (sender === null) return quiet(nobodyToSendAs);
	const tally = await sendApproaches(supabase, await readSendableDrafts(supabase, due.slice(0, share)), sender);
	const stillDue = due.length - tally.sent;
	return { rowsWritten: tally.sent, resumeMarker: noMarker, note: `${describeSending(tally)} ${stillDue} still due in the sendings to come.`, isFinished: true };
}
