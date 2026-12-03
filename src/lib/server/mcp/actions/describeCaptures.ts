import { capturePageKindLabels } from '$lib/data/captureRules';
import { formatBritishDate } from '$lib/data/britishDate';
import type { ShownCapture } from '$lib/server/captures/captureRecord';

export const noCaptureToFile =
	'No file waiting in your chat’s upload box has that id. Call list_held_uploads to see what is ' +
	'there; a file already kept as a capture is listed by list_captures.';

/** The screenshots kept on a record, one line each, as list_captures and read_person give them. */
export function describeCaptures(name: string, captures: ShownCapture[]): string {
	if (captures.length === 0) return `No screenshots are kept on ${name}'s record yet.`;
	const lines = captures.map(describeCapture);
	return [`Screenshots kept on ${name}'s record, newest first:`, ...lines].join('\n');
}

export function describeCapture(capture: ShownCapture): string {
	const address = capture.pageAddress === null ? '' : ` (${capture.pageAddress})`;
	const supplied = `supplied by ${capture.suppliedByName} on ${formatBritishDate(capture.suppliedAt)}`;
	const kind = capturePageKindLabels[capture.pageKind];
	return `- ${kind}${address}: ${capture.whatItShows} — ${capture.filename}, ${supplied}; capture id: ${capture.id}`;
}

export function captureKeptSentence(filename: string, names: string[], captureId: string): string {
	return `"${filename}" is kept on ${names.join(' and ')}'s record (capture id: ${captureId}).`;
}
