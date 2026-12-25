import type { CallReport } from './callReport';

/** Vapi's word for a call the agent handed to someone: it reports the hand-over, never whether anyone picked up. */
export const forwardedCall = 'assistant-forwarded-call';

export const forwardedCallOutcome =
	'Ellie tried to put the caller through. The phone line cannot tell whether anyone answered, ' +
	'so if nobody has spoken to them, call them back.';

const outcomesByReason: Record<string, string> = {
	[forwardedCall]: forwardedCallOutcome,
	'customer-ended-call': 'Caller hung up',
	'assistant-ended-call': 'Ellie closed the call after taking the message'
};

const voicemailReason = /voicemail/i;
const failedReason = /error|fail/i;

/** How a call ended, in words for the team; empty when the agent gave no reason. */
export function callOutcomeInWords(endedReason: string): string {
	if (endedReason === '') return '';
	const known = outcomesByReason[endedReason];
	if (known !== undefined) return known;
	if (voicemailReason.test(endedReason)) return 'Reached voicemail';
	if (failedReason.test(endedReason)) return `Call ended with an error (${endedReason})`;
	return endedReason.replace(/-/g, ' ');
}

const secondsInAMinute = 60;

/** "3m 12s", or "unknown" when the agent reported no length. */
export function callLengthInWords(durationSeconds: number | null): string {
	if (durationSeconds === null || Number.isNaN(durationSeconds) || durationSeconds === 0) return 'unknown';
	const minutes = Math.floor(durationSeconds / secondsInAMinute);
	const seconds = Math.round(durationSeconds % secondsInAMinute);
	return `${minutes}m ${seconds}s`;
}

/** When the call started, UK time, as "25/11/2026, 14:43". */
export function callTimeInWords(startedAt: string | null): string {
	if (startedAt === null) return 'unknown';
	const moment = new Date(startedAt);
	const isReadable = !Number.isNaN(moment.getTime());
	if (!isReadable) return startedAt;
	return moment.toLocaleString('en-GB', { timeZone: 'Europe/London', dateStyle: 'short', timeStyle: 'short' });
}

const ukCountryCode = '44';
const ukNumberDigits = 12;

/** A UK number as people write it, +447401484178 as 07401 484178; any other number as given. */
export function ukLocalNumber(number: string): string {
	const digits = number.replace(/\D/g, '');
	if (!digits.startsWith(ukCountryCode) || digits.length !== ukNumberDigits) return number;
	return `0${digits.slice(2, 6)} ${digits.slice(6)}`;
}

const urgentDetail = 'urgent';
const yesAnswer = /^(yes|true)$/i;

/** Whether the agent noted a call detail as a yes. */
export function isDetailYes(report: CallReport, detail: string): boolean {
	return yesAnswer.test(report.details[detail] ?? '');
}

/** Whether the agent marked the call urgent. */
export function isUrgentCall(report: CallReport): boolean {
	return isDetailYes(report, urgentDetail);
}

/** The detail names the agent keeps the caller's name under: it often mishears names, so a name is shown as heard. */
export const callerNameDetails = ['caller_name', 'callerName'];

/** A call detail's name as a label: caller_name as "Caller name (as heard)", any other with its words spaced out. */
export function callDetailLabel(name: string): string {
	if (callerNameDetails.includes(name)) return 'Caller name (as heard)';
	const words = name.replace(/_/g, ' ');
	return words.charAt(0).toUpperCase() + words.slice(1);
}

/** The call details worth showing, with any left blank by the agent taken out. */
export function filledCallDetails(report: CallReport): [string, string][] {
	return Object.entries(report.details).filter(([, value]) => value.trim() !== '');
}

/** The recording's link when it is a plain https address, else empty, so no other kind of link reaches an email. */
export function safeRecordingLink(link: string): string {
	try {
		const address = new URL(link);
		return address.protocol === 'https:' ? address.href : '';
	} catch {
		return '';
	}
}
