import { rowFilterFor, type RowFilter } from './rowFilters';
import type { MadeUpRow } from './madeUpData';

const wordsThatAreNotColumns = new Set(['select', 'order', 'limit', 'offset', 'on_conflict', 'columns', 'or', 'and']);
const descending = 'desc';

/** The rows of a made-up table a request asks for: filtered by its plain columns, in its order, cut to its limit. */
export function rowsAsked(rows: MadeUpRow[], query: URLSearchParams): MadeUpRow[] {
	const filters = filtersOf(query);
	const passing = rows.filter((row) => filters.every((filter) => filter(row)));
	const ordered = inOrder(passing, query.get('order'));
	const offset = Number(query.get('offset') ?? 0);
	const limit = query.get('limit');
	return ordered.slice(offset, limit === null ? undefined : offset + Number(limit));
}

function filtersOf(query: URLSearchParams): RowFilter[] {
	return [...query.entries()].flatMap(([column, condition]) => filterOf(column, condition));
}

/** A filter on what a row embeds, or on a field inside a json column, is left to the made-up rows themselves. */
function filterOf(column: string, condition: string): RowFilter[] {
	if (wordsThatAreNotColumns.has(column) || !isPlainColumn(column)) return [];
	const filter = rowFilterFor(column, condition);
	return filter === null ? [] : [filter];
}

function isPlainColumn(column: string): boolean {
	return /^[a-z0-9_]+$/i.test(column);
}

function inOrder(rows: MadeUpRow[], order: string | null): MadeUpRow[] {
	if (order === null) return rows;
	const keys = order
		.split(',')
		.map((key) => key.split('.'))
		.filter(([column]) => isPlainColumn(column));
	return [...rows].sort((first, second) => firstDifference(keys, first, second));
}

function firstDifference(keys: string[][], first: MadeUpRow, second: MadeUpRow): number {
	for (const [column, direction] of keys) {
		const difference = compareHeld(first[column], second[column]);
		if (difference !== 0) return direction === descending ? -difference : difference;
	}
	return 0;
}

function compareHeld(first: unknown, second: unknown): number {
	if (typeof first === 'number' && typeof second === 'number') return first - second;
	return String(first ?? '').localeCompare(String(second ?? ''));
}
