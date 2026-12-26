import { salesMeetingHost } from '../preOnboarding/salesMeetingHost';

const blankLineKept = /(\n\s*\n)/;
const blankLine = /\n\s*\n/;
const fewestParagraphsBeforeTheSignOff = 2;

export const noCloseToReplace =
	`This email has no closing paragraph before a sign-off from ${salesMeetingHost.name}, so its close cannot be rewritten alone. ` +
	'Rewrite the whole email with redraft_prospect_approach. Nothing was changed.';
export const closeNotOneParagraph = 'The close is one paragraph: give it without blank lines. Nothing was changed.';

function isWritten(part: string): boolean {
	return part.trim() !== '';
}

function writtenPositions(parts: string[]): number[] {
	return parts.flatMap((part, index) => (isWritten(part) && !blankLine.test(part) ? [index] : []));
}

/** True for the paragraph that signs the email as the meeting host. */
export function isSignOff(part: string): boolean {
	return part.trim().startsWith(salesMeetingHost.name);
}

/** Where the close, the paragraph before the sign-off, stands among the parts, or null when there is none. */
function closePositionIn(parts: string[]): number | null {
	const positions = writtenPositions(parts);
	const paragraphsBeforeTheSignOff = positions.findLastIndex((position) => isSignOff(parts[position]));
	return paragraphsBeforeTheSignOff < fewestParagraphsBeforeTheSignOff ? null : positions[paragraphsBeforeTheSignOff - 1];
}

/** The close an email has now, or null when it has none that can be rewritten alone. */
export function closeIn(body: string): string | null {
	const parts = body.split(blankLineKept);
	const position = closePositionIn(parts);
	return position === null ? null : parts[position].trim();
}

/**
 * The body with its close, the paragraph before the sign-off, replaced and every other word kept as it was, lines
 * after the sign-off included; or the refusal when the close is not one paragraph or the body has no close before a
 * sign-off from the meeting host.
 */
export function bodyWithClose(body: string, close: string): { body: string } | { refusal: string } {
	const newClose = close.trim();
	if (newClose === '' || blankLine.test(newClose)) return { refusal: closeNotOneParagraph };
	const parts = body.split(blankLineKept);
	const closePosition = closePositionIn(parts);
	if (closePosition === null) return { refusal: noCloseToReplace };
	const kept = parts.map((part, index) => (index === closePosition ? newClose : part));
	return { body: kept.join('') };
}
