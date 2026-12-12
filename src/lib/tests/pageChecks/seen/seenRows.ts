import { actionNamesWithin } from './seenControls';
import type { SeenRow } from './pageAsSeen';

const rowsOfTables = 'tbody tr, [role="row"]';
const itemsOfLists = 'main ul > li, main ol > li';
const noBullet = 'none';
const hiddenFromReaders = 'aria-hidden';
const yes = 'true';
const pressable = 'pointer';
const pressingTheRow = 'open the row';
const longestWordsShown = 80;

/** Every row that holds a record, in a table or in a list of records, with what a person can do with it. */
export function rowsOnPage(): SeenRow[] {
	const tableRows = [...document.querySelectorAll(rowsOfTables)].filter(holdsARecord);
	const listRows = [...document.querySelectorAll(itemsOfLists)].filter(isRowOfRecords);
	return [...tableRows, ...listRows].filter(isDrawn).map((row) => ({ words: wordsOf(row), actions: actionsOf(row) }));
}

/**
 * A list drawn with bullets or numbers is prose to read; one drawn without is the page's own rows.
 * An item hidden from a screen reader is the list's heading or its decoration, and holds no record.
 */
function isRowOfRecords(item: Element): boolean {
	if (item.getAttribute(hiddenFromReaders) === yes) return false;
	return getComputedStyle(item).listStyleType === noBullet;
}

function isDrawn(row: Element): boolean {
	return row.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
}

/** A heading row inside the body holds no record. */
function holdsARecord(row: Element): boolean {
	return row.querySelector('td, [role="cell"], [role="gridcell"]') !== null;
}

function wordsOf(row: Element): string {
	return (row.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, longestWordsShown);
}

function actionsOf(row: Element): string[] {
	const actions = actionNamesWithin(row);
	const isPressable = getComputedStyle(row).cursor === pressable;
	return isPressable ? [pressingTheRow, ...actions] : actions;
}
