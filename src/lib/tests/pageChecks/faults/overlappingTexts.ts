import type { PageAsSeen, SeenBox, SeenText } from '../seen/pageAsSeen';

const narrowestOverlapSeen = 3;
const shareOfALineThatMustBeCovered = 0.35;

/** Words drawn on top of other words. Words that stay put while the page scrolls are left out: the page passes beneath them. */
export function overlappingTexts(seen: PageAsSeen): string[] {
	const texts = seen.texts.filter(({ isPinned }) => !isPinned);
	return texts.flatMap((text, index) =>
		texts
			.slice(index + 1)
			.filter((later) => overlap(text, later))
			.map((later) => sentenceFor(text, later))
	);
}

function sentenceFor(first: SeenText, second: SeenText): string {
	return `"${first.words}" and "${second.words}" are drawn on top of each other.`;
}

function overlap(first: SeenText, second: SeenText): boolean {
	return first.lines.some((line) => second.lines.some((other) => linesOverlap(line, other)));
}

function linesOverlap(first: SeenBox, second: SeenBox): boolean {
	const sharedWidth = Math.min(first.right, second.right) - Math.max(first.left, second.left);
	const sharedHeight = Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top);
	const shorterLine = Math.min(first.bottom - first.top, second.bottom - second.top);
	return sharedWidth >= narrowestOverlapSeen && sharedHeight > shorterLine * shareOfALineThatMustBeCovered;
}
