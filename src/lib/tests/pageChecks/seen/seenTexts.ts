import { boxOnPage, clippedByAncestors, isBigEnoughToSee } from './seenBoxes';
import type { SeenText } from './pageAsSeen';

/** A run of words on the page with the element that holds it. */
export type TextOnPage = SeenText & { holder: Element };

const neverDrawn = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'OPTION']);
const pinnedPositions = ['fixed', 'sticky'];

/** Every run of words a person can see, in the order the page holds them. */
export function textsOnPage(): TextOnPage[] {
	const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
	const texts: TextOnPage[] = [];
	for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
		const text = textSeenIn(node as Text);
		if (text !== null) texts.push(text);
	}
	return texts;
}

function textSeenIn(node: Text): TextOnPage | null {
	const words = (node.textContent ?? '').replace(/\s+/g, ' ').trim();
	const holder = node.parentElement;
	if (words === '' || holder === null || !isDrawn(holder)) return null;
	const range = document.createRange();
	range.selectNodeContents(node);
	const clippedLines = [...range.getClientRects()].map((line) => clippedByAncestors(boxOnPage(line), holder));
	const linesSeen = clippedLines.filter(({ box }) => isBigEnoughToSee(box) && box.right > 0 && box.bottom > 0);
	if (linesSeen.length === 0) return null;
	const isCutOff = linesSeen.some((line) => line.isCutOff);
	return { words, lines: linesSeen.map(({ box }) => box), isCutOff, isPinned: isPinned(holder), isShownAsCode: holder.closest('code') !== null, holder };
}

function isDrawn(holder: Element): boolean {
	if (neverDrawn.has(holder.tagName)) return false;
	return holder.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
}

function isPinned(holder: Element): boolean {
	for (let ancestor: Element | null = holder; ancestor !== null; ancestor = ancestor.parentElement) {
		const { position } = getComputedStyle(ancestor);
		if (pinnedPositions.includes(position)) return true;
	}
	return false;
}
