import { callSeconds, endingWords, type ArchivedCall } from '../archivedCall';

/** Vapi's endings for a call that finished as designed, as jewel-telephony's calls.py lists them; any other ending is a failure. */
export const normalEndings = new Set([
	'customer-ended-call',
	'assistant-ended-call',
	'assistant-said-end-call-phrase',
	'assistant-ended-call-after-message-spoken',
	'assistant-ended-call-with-hangup-task',
	'assistant-forwarded-call'
]);

const callerHungUp = 'customer-ended-call';

/** A caller hanging up this quickly may have dropped at the greeting: counted apart, never as a failure. */
export const shortHangUpSeconds = 15;

/** The word a call with no ending is filed under, as jewel-telephony's summary files it. */
export const noEnding = '(none)';

/** Whether a call failed: it ended any way other than as designed, or with no ending at all. */
export function isFailedCall(endedReason: string | null): boolean {
	return endedReason === null || !normalEndings.has(endedReason);
}

/** Whether the caller rang off within the first seconds, which may be a drop at the greeting. */
export function isShortHangUp(call: Pick<ArchivedCall, 'startedAt' | 'endedAt' | 'endedReason'>): boolean {
	const seconds = callSeconds(call) ?? 0;
	return call.endedReason === callerHungUp && seconds < shortHangUpSeconds;
}

/** The ending a failure is filed under. */
export function failureKindOf(endedReason: string | null): string {
	return endedReason ?? noEnding;
}

/** How a call ended as the call log shows it, a failed call marked as one. */
export function callLogEnding(endedReason: string | null): string {
	const words = endingWords(endedReason);
	return isFailedCall(endedReason) ? `Failed: ${words}` : words;
}
