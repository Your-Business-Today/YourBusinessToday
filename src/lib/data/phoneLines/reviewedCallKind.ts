import { forwardedCall } from './callReportWords';
import { detailOf, oneLine, saidOf, type CallDetails } from './reviewedCallWords';

/** Where a call falls in the weekly review, as jewel-telephony's weekly review sorted them. */
export type ReviewedCallKind = 'silent' | 'noise' | 'transferred' | 'urgent' | 'callBack' | 'message';

/** What the review reads of one kept call. */
export type CallToReview = { summary: string; details: CallDetails; transcript: string; endedReason: string | null };

const noiseCallTypes = new Set(['sales call', 'wrong number or recorded message']);
const noMessageLeft = 'no message left';
const noActionWords = new Set(['', 'none', 'no action', 'n/a', 'nothing']);
const yesWords = new Set(['yes', 'true']);
const fewestWordsBeyondAGreeting = 4;

export const silentWords = 'Hung up before saying anything';
export const noMessageWords = 'Hung up before leaving a message.';

function isUrgent(details: CallDetails): boolean {
	return yesWords.has(detailOf(details, 'urgent').toLowerCase());
}

function needsAction(details: CallDetails): boolean {
	const actionNeeded = detailOf(details, 'action_needed').trim().toLowerCase();
	return !noActionWords.has(actionNeeded);
}

function kindOfMessage(call: CallToReview, callType: string): ReviewedCallKind {
	const hasDetails = Object.keys(call.details).length > 0;
	if (callType === noMessageLeft) return 'callBack';
	if (!hasDetails) return 'callBack';
	if (needsAction(call.details)) return 'callBack';
	return 'message';
}

/** Where the call falls: silent, sales and noise, put through, urgent, waiting on a call back, or a message taken. */
export function reviewedCallKind(call: CallToReview): ReviewedCallKind {
	const callType = detailOf(call.details, 'call_type').toLowerCase();
	const isForwarded = call.endedReason === forwardedCall;
	if (saidOf(call.transcript).length === 0) return 'silent';
	if (noiseCallTypes.has(callType)) return 'noise';
	if (isForwarded) return isUrgent(call.details) ? 'urgent' : 'transferred';
	if (isUrgent(call.details)) return 'urgent';
	return kindOfMessage(call, callType);
}

/** The review's line on the call: the agent's summary, else the reason noted, else what the caller first said. */
export function reviewedCallText(call: CallToReview, kind: ReviewedCallKind): string {
	if (kind === 'silent') return silentWords;
	const callType = detailOf(call.details, 'call_type').toLowerCase();
	if (kind === 'callBack' && callType === noMessageLeft) return noMessageWords;
	const said = saidOf(call.transcript);
	const firstRealWords = said.find((line) => line.split(/\s+/).length >= fewestWordsBeyondAGreeting) ?? said.join(' ');
	const reason = detailOf(call.details, 'reason');
	const text = [call.summary, reason, firstRealWords].find((candidate) => candidate !== '') ?? '';
	return oneLine(text);
}
