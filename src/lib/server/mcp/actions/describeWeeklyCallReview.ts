import { formatBritishDate, formatUkDateTime, formatUkWeekdayAndTime } from '$lib/data/britishDate';
import type { CallGap } from '$lib/data/phoneLines/archivedCall';
import type { AskedFor, ReviewedCall, WeeklyCallReview } from '$lib/data/phoneLines/weeklyCallReview';

function describeCall(call: ReviewedCall): string {
	const who = call.who === '' ? '' : `${call.who}. `;
	return `- ${formatUkWeekdayAndTime(call.startedAt)}, line ${call.lineCode}: ${who}${call.text} (callId ${call.id})`;
}

function describeSection(title: string, calls: ReviewedCall[], emptyWords: string): string[] {
	if (calls.length === 0) return [`## ${title}`, emptyWords];
	return [`## ${title}`, ...calls.map(describeCall)];
}

function describeAskedFor(askedFor: AskedFor[]): string[] {
	if (askedFor.length === 0) return ['## Who callers asked for', 'No caller asked for anyone by name this week.'];
	return ['## Who callers asked for', ...askedFor.map((asked) => `- ${asked.name}: ${asked.calls}`)];
}

function describeGap(gap: CallGap): string {
	return `Gap: calls from ${formatUkDateTime(gap.from)} to ${formatUkDateTime(gap.to)} UK time could not be fetched, so this week is incomplete.`;
}

/** The week's call review as the connector gives it: the gaps, the counts, then each list the Monday review held. */
export function describeWeeklyCallReview(companyName: string, review: WeeklyCallReview): string {
	const { week, glance } = review;
	const heading = `${companyName}'s calls, Monday ${formatBritishDate(week.monday)} to Sunday ${formatBritishDate(week.sunday)}, UK time.`;
	const counts =
		`${glance.calls} calls answered by the voice agent: ${glance.messages} messages, ${glance.putThrough} put through, ` +
		`${glance.silent} hung up silent, ${glance.noise} sales and noise, ${glance.urgent} urgent.`;
	return [
		heading,
		...review.gaps.map(describeGap),
		counts,
		...describeSection('Urgent', review.urgent, 'No urgent calls.'),
		...describeSection('Needs a call back', review.callBack, 'Nothing waiting on a call back.'),
		...describeAskedFor(review.askedFor),
		...describeSection('Sales calls and recorded messages', review.noise, 'None.')
	].join('\n');
}
