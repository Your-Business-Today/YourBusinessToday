import type { SupabaseClient } from '@supabase/supabase-js';
import { describeSending } from '$lib/data/approaches/describeSending';
import { emailOrderOf } from '$lib/data/approachRanking/readyOrder';
import { readApproachSending } from './approachSending';
import { dueApproachesAt, shareOfDue } from '$lib/data/approaches/dueApproaches';
import { limitAtPace } from '$lib/data/approaches/sendingPace';
import { readLinedUp, readSendOnDays } from '$lib/server/approachLineUp/lineUpWriter';
import { readReadyOrder } from '$lib/server/approachRanking/readReadyOrder';
import { readSendableDrafts } from './approachWriter';
import { readTodaysSending } from './readTodaysSending';
import { roomLeftToday } from '$lib/data/approaches/sendingWarmUp';
import { sendApproaches } from './sendApproaches';
import { sendingHoursInWords, sendingsLeftAt } from '$lib/data/approaches/sendingHours';
import { ukClockAt } from '$lib/data/ukClock';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';

const noMarker = '';
const outsideHours = `Approach emails go ${sendingHoursInWords}; nothing goes outside those hours.`;
const nothingDue = 'Nothing is due this hour: no email is lined up whose day has come with room left today at the pace set, and automatic sending is off.';
const nobodyToSendAs = 'The emails lined up have nobody to go in the name of: whoever lined them up has left. Line them up again on the Pipeline.';

function quiet(note: string): WatchOutcome {
	return { rowsWritten: 0, resumeMarker: noMarker, note, isFinished: true };
}

/**
 * The hourly sending. In each sending hour of a working day it sends this hour's share of what is due: the emails a
 * person lined up, in ranked order, and after them every other email ready when an administrator has switched
 * automatic sending on. An email lined up for a day and time is held until then and goes in the first sending after.
 * The share spreads what can still go today over the sendings left, so the day's limit, or the lower pace a person
 * set, is never passed. Each goes in the name of whoever lined it up, or of whoever switched automatic sending on.
 */
export async function sendDueApproaches(supabase: SupabaseClient, now: Date = new Date()): Promise<WatchOutcome> {
	const sendingsLeft = sendingsLeftAt(ukClockAt(now));
	if (sendingsLeft === 0) return quiet(outsideHours);
	const [sending, ready, linedUpBy, sendOnByFirm, today] = await Promise.all([readApproachSending(supabase), readReadyOrder(supabase), readLinedUp(supabase), readSendOnDays(supabase), readTodaysSending(supabase)]);
	const isAutomatic = sending.isAutomatic && sending.switchedBy !== null;
	const due = dueApproachesAt(now, emailOrderOf(ready), { linedUpBy, sendOnByFirm }, isAutomatic);
	const roomToday = roomLeftToday(limitAtPace(today.limit, sending.dailyPace), today.sentToday);
	const share = shareOfDue(due, roomToday, sendingsLeft);
	if (share === 0) return quiet(nothingDue);
	const { inOrder } = due;
	const [firstDue] = inOrder;
	const sender = linedUpBy.get(firstDue) ?? sending.switchedBy;
	if (sender === null) return quiet(nobodyToSendAs);
	const tally = await sendApproaches(supabase, await readSendableDrafts(supabase, inOrder.slice(0, share)), sender);
	const stillDue = inOrder.length - tally.sent;
	return { rowsWritten: tally.sent, resumeMarker: noMarker, note: `${describeSending(tally)} ${stillDue} still due in the sendings to come.`, isFinished: true };
}
