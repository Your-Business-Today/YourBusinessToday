import type { SeenBox } from './pageAsSeen';

/** What is left of a box once every ancestor that hides its overflow has clipped it, and whether one cut it silently. */
export type ClippedBox = { box: SeenBox; isCutOff: boolean };

const hidingOverflows = ['hidden', 'clip'];
const scrollingOverflows = ['auto', 'scroll'];
const saysItIsShortened = 'ellipsis';
const noLineClamp = 'none';
const smallestLossSeen = 2;

export function boxOnPage(rectangle: DOMRect): SeenBox {
	const { scrollX, scrollY } = window;
	return { left: rectangle.left + scrollX, top: rectangle.top + scrollY, right: rectangle.right + scrollX, bottom: rectangle.bottom + scrollY };
}

export function clippedByAncestors(box: SeenBox, element: Element): ClippedBox {
	let clipped: ClippedBox = { box, isCutOff: false };
	for (let ancestor: Element | null = element; ancestor !== null; ancestor = ancestor.parentElement) {
		clipped = clippedBy(clipped, ancestor);
	}
	return clipped;
}

function clippedBy(clipped: ClippedBox, ancestor: Element): ClippedBox {
	const style = getComputedStyle(ancestor);
	const overflows = [style.overflowX, style.overflowY];
	const isClipping = overflows.some((overflow) => [...hidingOverflows, ...scrollingOverflows].includes(overflow));
	if (!isClipping) return clipped;
	const box = overlapOf(clipped.box, boxOnPage(ancestor.getBoundingClientRect()));
	const isSilentCut = overflows.some((overflow) => hidingOverflows.includes(overflow)) && !isShortenedOnPurpose(style) && hasLost(clipped.box, box);
	return { box, isCutOff: clipped.isCutOff || isSilentCut };
}

function isShortenedOnPurpose(style: CSSStyleDeclaration): boolean {
	return style.textOverflow === saysItIsShortened || style.getPropertyValue('-webkit-line-clamp') !== noLineClamp;
}

function hasLost(whole: SeenBox, kept: SeenBox): boolean {
	const widthLost = whole.right - whole.left - (kept.right - kept.left);
	const heightLost = whole.bottom - whole.top - (kept.bottom - kept.top);
	return widthLost >= smallestLossSeen || heightLost >= smallestLossSeen;
}

export function overlapOf(first: SeenBox, second: SeenBox): SeenBox {
	const left = Math.max(first.left, second.left);
	const top = Math.max(first.top, second.top);
	return { left, top, right: Math.max(left, Math.min(first.right, second.right)), bottom: Math.max(top, Math.min(first.bottom, second.bottom)) };
}

export function isBigEnoughToSee(box: SeenBox): boolean {
	return box.right - box.left >= smallestLossSeen && box.bottom - box.top >= smallestLossSeen;
}
