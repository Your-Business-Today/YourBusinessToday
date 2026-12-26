import type { PageAsSeen, SeenText } from '../seen/pageAsSeen';

const fewestLinesOfAColumn = 8;
const fewestWordsALineHolds = 2;

/** Words squeezed into a column about one word wide, so that a line of words reads down the page. */
export function squeezedTexts(seen: PageAsSeen): string[] {
	return seen.texts.filter(isSqueezed).map(({ words, lines }) => `"${words}" is squeezed into a column of ${lines.length} lines, about one word to a line.`);
}

function isSqueezed({ words, lines }: SeenText): boolean {
	const wordCount = words.split(' ').length;
	return lines.length >= fewestLinesOfAColumn && wordCount >= lines.length && wordCount < lines.length * fewestWordsALineHolds;
}
