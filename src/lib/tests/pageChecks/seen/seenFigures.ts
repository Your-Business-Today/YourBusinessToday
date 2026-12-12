import type { SeenFigure } from './pageAsSeen';
import type { TextOnPage } from './seenTexts';

const figureAlone = /^[£$€]?-?\d[\d,]*(\.\d+)?%?$/;
const hasLetters = /\p{L}{2}/u;
const furthestLabelIsThisManyLevelsUp = 4;
const definition = 'dd';

/** Every number that stands by itself, with the words nearest it that say what it counts. */
export function figuresAmong(texts: TextOnPage[]): SeenFigure[] {
	return texts.filter(({ words }) => figureAlone.test(words)).map(({ words, holder }) => ({ figure: words, label: labelOf(holder, words) }));
}

function labelOf(holder: Element, figure: string): string {
	let level = 0;
	for (let ancestor: Element | null = holder; ancestor !== null && level <= furthestLabelIsThisManyLevelsUp; ancestor = ancestor.parentElement) {
		const label = labelGivenBy(ancestor, figure);
		if (label !== null) return label;
		level += 1;
	}
	return '';
}

/** A table cell is labelled by its column or its row and nothing further up; anything else by its own name or its other words. */
function labelGivenBy(ancestor: Element, figure: string): string | null {
	const named = ancestor.getAttribute('aria-label') ?? ancestor.getAttribute('title') ?? '';
	if (hasLetters.test(named)) return named;
	const otherWords = (ancestor.textContent ?? '').replace(figure, ' ').replace(/\s+/g, ' ').trim();
	if (hasLetters.test(otherWords)) return otherWords;
	if (ancestor instanceof HTMLTableCellElement) return headingOfCell(ancestor);
	if (ancestor.matches(definition)) return termOf(ancestor);
	return null;
}

function termOf(definition: Element): string {
	const term = definition.previousElementSibling;
	return (term?.textContent ?? '').trim();
}

function headingOfCell(cell: HTMLTableCellElement): string {
	const table = cell.closest('table');
	const columnHeading = table?.querySelector(`thead tr:last-child > :nth-child(${cell.cellIndex + 1})`);
	const rowHeading = cell.parentElement?.querySelector('th');
	const heading = `${columnHeading?.textContent ?? ''} ${rowHeading?.textContent ?? ''}`;
	return heading.replace(/\s+/g, ' ').trim();
}
