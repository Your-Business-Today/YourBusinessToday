import type { DomainCloud, DomainCloudWord } from './domainCloud';

/** How large a word is drawn, in rem: the least-touched thing, the most-touched, and the one chosen. */
export const cloudWordSizes = { smallest: 0.95, largest: 3.25, chosen: 3.5 } as const;

/** How sharply size follows what a word touches: below one, the quiet words stay readable beside the loud ones. */
const sizeCurve = 0.6;

/** A word as the cloud draws it: its size, and whether it is the one chosen. */
export type ShownCloudWord = DomainCloudWord & { size: number; isChosen: boolean };

/** The words shown: the whole business, or the chosen thing and what it touches, the largest in the middle and the smaller towards the edges. */
export function cloudShown(cloud: DomainCloud, chosenSlug: string | null): ShownCloudWord[] {
	const chosen = cloud.words.find((word) => word.slug === chosenSlug);
	const words = chosen === undefined ? cloud.words : cloud.words.filter((word) => word === chosen || chosen.touches.includes(word.slug));
	const mostTouches = Math.max(1, ...words.map((word) => word.touches.length));
	const sizeOf = (word: DomainCloudWord) => {
		if (word === chosen) return cloudWordSizes.chosen;
		const share = Math.pow(word.touches.length / mostTouches, sizeCurve);
		return cloudWordSizes.smallest + share * (cloudWordSizes.largest - cloudWordSizes.smallest);
	};
	const shown = words.map((word) => ({ ...word, size: sizeOf(word), isChosen: word === chosen }));
	return largestInTheMiddle(shown);
}

function largestInTheMiddle(words: ShownCloudWord[]): ShownCloudWord[] {
	const largestFirst = [...words].sort((first, second) => second.size - first.size);
	const left = largestFirst.filter((_, place) => place % 2 === 1).reverse();
	const right = largestFirst.filter((_, place) => place % 2 === 0);
	return [...left, ...right];
}
