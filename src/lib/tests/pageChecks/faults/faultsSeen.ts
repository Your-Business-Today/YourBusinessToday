import { overlappingTexts } from './overlappingTexts';
import { squeezedTexts } from './squeezedTexts';
import { wordsFromTheCode } from './wordsFromTheCode';
import type { AgreedVisit } from '../agreements/pageAgreement';
import type { PageAsSeen } from '../seen/pageAsSeen';

const widthARoundingMayAdd = 1;
const unnamedKinds = { button: 'A button', link: 'A link', field: 'A field' };

/** Everything wrong with a page that a person would see at a glance, one sentence each, set against what was agreed for the visit. */
export function faultsSeen(seen: PageAsSeen, visit: AgreedVisit): string[] {
	const faults = [
		...scrollsSideways(seen),
		...cutOffTexts(seen),
		...overlappingTexts(seen),
		...squeezedTexts(seen),
		...figuresWithNoLabel(seen),
		...rowsWithNothingToDo(seen, visit),
		...controlsWithNoName(seen),
		...wordsFromTheCode(seen),
		...agreedAndNotShown(seen, visit),
		...agreedAndNotOffered(seen, visit)
	];
	return [...new Set(faults)];
}

function scrollsSideways({ width, widthOfContent }: PageAsSeen): string[] {
	if (widthOfContent <= width + widthARoundingMayAdd) return [];
	return [`The page is ${widthOfContent} wide on a screen ${width} wide, so it scrolls sideways.`];
}

function cutOffTexts(seen: PageAsSeen): string[] {
	return seen.texts.filter(({ isCutOff }) => isCutOff).map(({ words }) => `"${words}" is cut off, with nothing to say there is more.`);
}

function figuresWithNoLabel(seen: PageAsSeen): string[] {
	return seen.figures.filter(({ label }) => label === '').map(({ figure }) => `The number ${figure} has no label to say what it counts.`);
}

function rowsWithNothingToDo(seen: PageAsSeen, visit: AgreedVisit): string[] {
	if (visit.rowsAreOnlyRead !== undefined) return [];
	return seen.rows.filter(({ actions }) => actions.length === 0).map(({ words }) => `The row "${words}" gives a person nothing to do with it.`);
}

function controlsWithNoName(seen: PageAsSeen): string[] {
	return seen.controls.filter(({ name }) => name === '').map(({ kind, markup }) => `${unnamedKinds[kind]} has no name to say what it does: ${markup}`);
}

function agreedAndNotShown(seen: PageAsSeen, visit: AgreedVisit): string[] {
	const everyWord = seen.texts.map(({ words }) => words).join(' ');
	return visit.mustShow.filter((agreed) => !everyWord.includes(agreed)).map((agreed) => `It was agreed the page shows "${agreed}", and it does not.`);
}

function agreedAndNotOffered(seen: PageAsSeen, visit: AgreedVisit): string[] {
	const offered = new Set(seen.controls.map(({ name }) => name));
	return visit.mustOffer.filter((agreed) => !offered.has(agreed)).map((agreed) => `It was agreed the page offers "${agreed}", and nothing a person can press goes by that name.`);
}
