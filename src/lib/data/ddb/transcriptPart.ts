/** The most characters one connector answer hands over: about 15,000 words, well inside what a Claude reads in one reply. */
export const mostCharactersPerPart = 80_000;

export const firstCharacter = 0;

/** A stretch of a transcript's text: where it starts, the text, where the next part starts and how long the whole is. */
export type TranscriptPart = { offset: number; text: string; nextOffset: number | null; totalLength: number };

export const partRefusals = {
	offset: 'offset is a whole number of characters from 0, or left out to start at the beginning. Nothing was read.',
	length: `length is a whole number of characters from 1 to ${mostCharactersPerPart}, or left out for ${mostCharactersPerPart}. Nothing was read.`
};

/** A whole number of characters that may be left out, read as the fallback; null when what was sent is not one from the least. */
export function readCharacterCount(value: unknown, least: number, fallback: number): number | null {
	if (value === undefined || value === null || value === '') return fallback;
	const count = Number(value);
	const isWholeFromLeast = Number.isInteger(count) && count >= least;
	if (!isWholeFromLeast) return null;
	return count;
}

/** The part of the text from offset, at most length characters long. */
export function partOf(text: string, offset: number, length: number): TranscriptPart {
	const totalLength = text.length;
	const end = Math.min(offset + length, totalLength);
	const nextOffset = end < totalLength ? end : null;
	return { offset, text: text.slice(offset, end), nextOffset, totalLength };
}

export function isPastTheEnd(text: string, offset: number): boolean {
	return offset > firstCharacter && offset >= text.length;
}
