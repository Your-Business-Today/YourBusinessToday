import { forwardedCall } from './callReportWords';
import { detailOf, oneLine, saidOf, type CallDetails } from './reviewedCallWords';

/** Where a call falls in the weekly review, as jewel-telephony's weekly review sorted them. */
export const reviewedCallKinds = {
	silent: 'silent',
	noise: 'noise',
	transferred: 'transferred',
	urgent: 'urgent',
	callBack: 'callBack',
	message: 'message'
} as const;

export type ReviewedCallKind = (typeof reviewedCallKinds)[keyof typeof reviewedCallKinds];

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
	if (callType === noMessageLeft) return reviewedCallKinds.callBack;
	if (!hasDetails) return reviewedCallKinds.callBack;
	if (needsAction(call.details)) return reviewedCallKinds.callBack;
	return reviewedCallKinds.message;
}

/** Where the call falls: silent, sales and noise, put through, urgent, waiting on a call back, or a message taken. */
export function reviewedCallKind(call: CallToReview): ReviewedCallKind {
	const callType = detailOf(call.details, 'call_type').toLowerCase();
	const isForwarded = call.endedReason === forwardedCall;
	const isUrgentCall = isUrgent(call.details);
	const said = saidOf(call.transcript);
	if (said.length === 0) return reviewedCallKinds.silent;
	if (noiseCallTypes.has(callType)) return reviewedCallKinds.noise;
	if (isForwarded) return isUrgentCall ? reviewedCallKinds.urgent : reviewedCallKinds.transferred;
	if (isUrgentCall) return reviewedCallKinds.urgent;
	return kindOfMessage(call, callType);
}

/** The review's line on the call: the agent's summary, else the reason noted, else what the caller first said. */
export function reviewedCallText(call: CallToReview, kind: ReviewedCallKind): string {
	const callType = detailOf(call.details, 'call_type').toLowerCase();
	const isHangUpBeforeAMessage = kind === reviewedCallKinds.callBack && callType === noMessageLeft;
	if (kind === reviewedCallKinds.silent) return silentWords;
	if (isHangUpBeforeAMessage) return noMessageWords;
	const said = saidOf(call.transcript);
	const firstRealWords = said.find((line) => line.split(/\s+/).length >= fewestWordsBeyondAGreeting) ?? said.join(' ');
	const reason = detailOf(call.details, 'reason');
	const text = [call.summary, reason, firstRealWords].find((candidate) => candidate !== '') ?? '';
	return oneLine(text);
}
