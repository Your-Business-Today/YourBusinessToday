import type { ArchivedCallInFull, CallGap } from './archivedCall';
import { reviewedCallKind, reviewedCallKinds, reviewedCallText, type ReviewedCallKind } from './reviewedCallKind';
import { detailOf, whoCalled } from './reviewedCallWords';
import type { ReviewWeek } from './reviewWeek';

/** One call as the review lists it: when, the line, who rang and what it was about. Never the caller's number. */
export type ReviewedCall = { id: string; startedAt: string; lineCode: string; kind: ReviewedCallKind; who: string; text: string };

/** How many calls fell each way, as the review's at a glance row counts them. */
export type CallsAtAGlance = { calls: number; messages: number; putThrough: number; silent: number; noise: number; urgent: number };

export type AskedFor = { name: string; calls: number };

/** A company's calls over one week, Monday to Sunday UK time, as jewel-telephony's Monday review gave them. */
export type WeeklyCallReview = {
	week: ReviewWeek;
	glance: CallsAtAGlance;
	urgent: ReviewedCall[];
	callBack: ReviewedCall[];
	noise: ReviewedCall[];
	askedFor: AskedFor[];
	gaps: CallGap[];
};

function reviewedCall(call: ArchivedCallInFull): ReviewedCall {
	const toReview = { summary: call.summary, details: call.details, transcript: call.transcript, endedReason: call.endedReason };
	const kind = reviewedCallKind(toReview);
	const text = reviewedCallText(toReview, kind);
	return { id: call.id, startedAt: call.startedAt, lineCode: call.lineCode, kind, who: whoCalled(call.details), text };
}

function countOf(calls: ReviewedCall[], kinds: ReviewedCallKind[]): number {
	return calls.filter((call) => kinds.includes(call.kind)).length;
}

function callsOfKind(calls: ReviewedCall[], kind: ReviewedCallKind): ReviewedCall[] {
	return calls.filter((call) => call.kind === kind);
}

function glanceAt(calls: ReviewedCall[]): CallsAtAGlance {
	return {
		calls: calls.length,
		messages: countOf(calls, [reviewedCallKinds.message, reviewedCallKinds.callBack]),
		putThrough: countOf(calls, [reviewedCallKinds.transferred]),
		silent: countOf(calls, [reviewedCallKinds.silent]),
		noise: countOf(calls, [reviewedCallKinds.noise]),
		urgent: countOf(calls, [reviewedCallKinds.urgent])
	};
}

/** Who callers asked for, the most asked first, names asked for equally kept in the order they were first asked. */
function askedForIn(calls: ArchivedCallInFull[]): AskedFor[] {
	const callsByName = new Map<string, number>();
	for (const call of calls) {
		const name = detailOf(call.details, 'asked_for').trim();
		const callsSoFar = callsByName.get(name) ?? 0;
		if (name !== '') callsByName.set(name, callsSoFar + 1);
	}
	const asked = [...callsByName].map(([name, count]) => ({ name, calls: count }));
	return asked.sort((first, second) => second.calls - first.calls);
}

function isInWeek(moment: string, week: ReviewWeek): boolean {
	const instant = Date.parse(moment);
	return instant >= Date.parse(week.from) && instant < Date.parse(week.to);
}

function overlapsWeek(gap: CallGap, week: ReviewWeek): boolean {
	return Date.parse(gap.from) < Date.parse(week.to) && Date.parse(gap.to) > Date.parse(week.from);
}

/** The week's review of the company's calls: what came in, what is urgent, what waits on a call back, and who was asked for. */
export function weeklyCallReview(week: ReviewWeek, keptCalls: ArchivedCallInFull[], gaps: CallGap[]): WeeklyCallReview {
	const weeksCalls = keptCalls.filter((call) => isInWeek(call.startedAt, week));
	const inOrder = weeksCalls.sort((first, second) => Date.parse(first.startedAt) - Date.parse(second.startedAt));
	const reviewed = inOrder.map(reviewedCall);
	return {
		week,
		glance: glanceAt(reviewed),
		urgent: callsOfKind(reviewed, reviewedCallKinds.urgent),
		callBack: callsOfKind(reviewed, reviewedCallKinds.callBack),
		noise: callsOfKind(reviewed, reviewedCallKinds.noise),
		askedFor: askedForIn(inOrder),
		gaps: gaps.filter((gap) => overlapsWeek(gap, week))
	};
}
