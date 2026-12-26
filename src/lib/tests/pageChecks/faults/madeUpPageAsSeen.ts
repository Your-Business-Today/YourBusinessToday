import type { AgreedVisit } from '../agreements/pageAgreement';
import type { PageAsSeen, SeenText } from '../seen/pageAsSeen';
import { nothingMadeUp } from '../standIn/madeUpData';

const lineHeight = 20;

/** Words on a line of their own at this height down the page, as wide as asked. */
export function textSeen(words: string, top: number, width = 100): SeenText {
	return { words, lines: [{ left: 0, top, right: width, bottom: top + lineHeight }], isCutOff: false, isPinned: false, isShownAsCode: false };
}

/** Words wrapped down the page over this many lines. */
export function textOnLines(words: string, lineCount: number): SeenText {
	const lines = Array.from({ length: lineCount }, (_, line) => textSeen(words, line * lineHeight).lines).flat();
	return { ...textSeen(words, 0), lines };
}

/** A page a person would find nothing wrong with, changed by whatever the test says is seen instead. */
export function pageSeen(changes: Partial<PageAsSeen>): PageAsSeen {
	return { width: 390, widthOfContent: 390, texts: [textSeen('Leads', 0)], figures: [], rows: [], controls: [], ...changes };
}

/** A visit that agrees nothing in particular, changed by whatever the test agrees. */
export function visitAgreeing(changes: Partial<AgreedVisit>): AgreedVisit {
	return { name: 'made up', address: '/leads', isSignedIn: true, isEmpty: false, madeUp: () => nothingMadeUp, mustShow: [], mustOffer: [], ...changes };
}
