import { controlsOnPage } from './seenControls';
import { wordsShownInFields } from './seenFieldWords';
import { figuresAmong } from './seenFigures';
import { rowsOnPage } from './seenRows';
import { textsOnPage } from './seenTexts';
import type { PageAsSeen } from './pageAsSeen';

/** Runs in the browser, on the page as it stands: reads what a person sees there, and judges none of it. */
export function readPageAsSeen(): PageAsSeen {
	const texts = textsOnPage();
	const { documentElement } = document;
	return {
		width: window.innerWidth,
		widthOfContent: documentElement.scrollWidth,
		texts: [...texts.map(({ words, lines, isCutOff, isPinned, isShownAsCode }) => ({ words, lines, isCutOff, isPinned, isShownAsCode })), ...wordsShownInFields()],
		figures: figuresAmong(texts),
		rows: rowsOnPage(),
		controls: controlsOnPage()
	};
}
