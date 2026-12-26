import { formatUkDateTime } from '$lib/data/britishDate';
import { callLogPageSize } from '$lib/server/phoneLines/archive/readCallArchive';
import { passOnWords, type PassOn } from '$lib/data/phoneLines/receptionist/passOn';
import { callSeconds, endingWords, type ArchivedCall, type ArchivedCallInFull, type CallGap } from '$lib/data/phoneLines/archivedCall';

function describeGap(gap: CallGap): string {
	return `Gap: calls from ${formatUkDateTime(gap.from)} to ${formatUkDateTime(gap.to)} UK time could not be fetched (${gap.reason}).`;
}

function describeCall(call: ArchivedCall): string {
	const caller = call.caller ?? 'a withheld number';
	const heading = `${formatUkDateTime(call.startedAt)}, line ${call.lineCode}, from ${caller}, ended: ${endingWords(call.endedReason)} (callId ${call.id}, startedAt ${call.startedAt})`;
	return call.summary === '' ? heading : `${heading}\n  ${call.summary}`;
}

/** The company's call log as the connector gives it: the gaps first, then the calls, and how to read an older page. */
export function describeCallLog(companyName: string, calls: ArchivedCall[], gaps: CallGap[]): string {
	const gapLines = gaps.map(describeGap);
	if (calls.length === 0) return [...gapLines, `No call is kept for ${companyName} in this stretch.`].join('\n');
	const olderPage = calls.length === callLogPageSize ? [`For older calls, give startedBefore as the last startedAt above.`] : [];
	return [...gapLines, `${calls.length} calls for ${companyName}, newest first:`, ...calls.map(describeCall), ...olderPage].join('\n');
}

function describeDetails(details: Record<string, unknown>): string {
	const entries = Object.entries(details);
	if (entries.length === 0) return 'Call details: none noted.';
	return ['Call details:', ...entries.map(([field, value]) => `- ${field}: ${typeof value === 'string' ? value : JSON.stringify(value)}`)].join('\n');
}

/** Who the receptionist put the call through to and how that went, when it did. */
export function describePassOn(passOn: PassOn | null): string[] {
	return passOn === null ? [] : [`${passOnWords(passOn)}.`];
}

/** One call in full, with its call details and transcript. */
export function describeFullCall(call: ArchivedCallInFull): string {
	const seconds = callSeconds(call);
	const length = seconds === null ? 'length not known' : `${seconds} seconds`;
	const summary = call.summary === '' ? 'No summary was written.' : `Summary: ${call.summary}`;
	const transcript = call.transcript === '' ? 'No transcript was kept.' : `Transcript:\n${call.transcript}`;
	return [`${describeCall(call)}, ${length}, on ${call.lineName}.`, summary, describeDetails(call.details), transcript].join('\n\n');
}
