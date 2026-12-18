import type { DomainCloud, DomainCloudWord } from './domainCloud';

/** How large a word is drawn, in rem: the least-touched thing, the most-touched, and the one chosen. */
export const cloudWordSizes = { smallest: 0.95, largest: 3.25, chosen: 3.5 } as const;

/** How sharply size follows what a word touches: below one, the quiet words stay readable beside the loud ones. */
const sizeCurve = 0.6;

/** A word as the cloud draws it: its size, and whether it is the one chosen. */
export type ShownCloudWord = DomainCloudWord & { size: number; isChosen: boolean };

/** The words shown: the whole business, or the chosen thing and what it touches, the largest in the middle and the smaller towards the edges. */
export function cloudShown(cloud: DomainCloud, chosenSlug: string | null): ShownCloudWord[] {
	const { words: everyWord } = cloud;
	const chosen = everyWord.find((word) => word.slug === chosenSlug);
	const touchedByChosen = chosen?.touches ?? [];
	const isShown = (word: DomainCloudWord) => chosen === undefined || word === chosen || touchedByChosen.includes(word.slug);
	const words = everyWord.filter(isShown);
	const mostTouches = Math.max(1, ...words.map(({ touches }) => touches.length));
	const sizeOf = (word: DomainCloudWord) => {
		if (word === chosen) return cloudWordSizes.chosen;
		const { touches } = word;
		const share = Math.pow(touches.length / mostTouches, sizeCurve);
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
