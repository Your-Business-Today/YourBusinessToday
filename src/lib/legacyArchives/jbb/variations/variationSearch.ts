import type { VariationRow } from './variationRegister';

const searchedColumns = ['Reference', 'Number', 'VariationRef', 'Title', 'Description', 'CostCode'] as const;
const spaces = /\s+/;

/** Whether every word searched for is in the variation's references, title, description, cost code or its request, in any case. */
export function matchesSearch(variation: VariationRow, search: string): boolean {
	const words = search.toLowerCase().split(spaces).filter(Boolean);
	const searchedText = searchedTextOf(variation);
	return words.every((word) => searchedText.includes(word));
}

/** The note beneath the search box: how many matched and what is searched. */
export function searchNoteOf(search: string, matchCount: number): string {
	const matches = `${matchCount} ${matchCount === 1 ? 'match' : 'matches'} for “${search}”`;
	return `${matches} · searches reference, title, description, cost code and request`;
}

function searchedTextOf(variation: VariationRow): string {
	const { fields, request, displayNumber } = variation;
	const kept = searchedColumns.map((column) => fields[column] ?? '');
	const requestText = request?.searchedText ?? '';
	return [displayNumber, ...kept, requestText].join('\n').toLowerCase();
}
