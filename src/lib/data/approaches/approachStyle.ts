import { salesMeetingHost } from '../preOnboarding/salesMeetingHost';

/**
 * How an approach must read, checked before it is kept (James, 4 Dec 2026): short clear sentences, no ", and", no
 * dashes, and written as the meeting host, never as James. A draft that breaks one is refused, never mended.
 */
export const approachStyle = { longestSentenceWords: 25 } as const;

const commaAnd = /,\s+and\b/i;
const dash = /[–—]|\s-\s/;
const writtenAsJames = /\bJames\b/;
const sentenceEnd = /[.!?]\s+|\n+/;
const nothingDrafted = ' Nothing was drafted.';

function longestSentenceIn(text: string): string | null {
	const sentences = text.split(sentenceEnd);
	const tooLong = sentences.find((sentence) => sentence.trim().split(/\s+/).length > approachStyle.longestSentenceWords);
	return tooLong ?? null;
}

/** Why the email does not read as it must, or null when it does. */
export function approachStyleRefusal(subject: string, body: string): string | null {
	const text = `${subject}\n${body}`;
	if (commaAnd.test(text)) return `The email uses ", and". Make it two short sentences instead.${nothingDrafted}`;
	if (dash.test(text)) return `The email uses a dash. Use a full stop instead.${nothingDrafted}`;
	if (writtenAsJames.test(text)) return `The email names James. Every approach is written and signed by ${salesMeetingHost.name}.${nothingDrafted}`;
	const longSentence = longestSentenceIn(body);
	if (longSentence === null) return null;
	return `This sentence is over ${approachStyle.longestSentenceWords} words: "${longSentence.trim()}". Split it.${nothingDrafted}`;
}
