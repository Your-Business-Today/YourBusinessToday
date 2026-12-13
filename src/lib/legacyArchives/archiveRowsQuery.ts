import { LegacyArchiveRowLimits } from './legacyArchiveLimits';

/** Which page of a table's rows is asked for: sorted by one of its columns or by their place in the CSV, and searched across every column. */
export type ArchiveRowsQuery = { pageNumber: number; sortColumn: string | null; isDescending: boolean; search: string };

/** What a page of rows may be asked with, as the page's address or a connector call gives it. */
export type ArchiveRowsAsked = { pageNumber?: unknown; sortColumn?: unknown; direction?: unknown; search?: unknown };

export const sortDirections = { ascending: 'ascending', descending: 'descending' } as const;

const firstPage = 1;

/** The query asked for, or why it cannot be read, naming the field. */
export function readArchiveRowsQuery(asked: ArchiveRowsAsked, columnNames: string[]): ArchiveRowsQuery | string {
	const pageNumber = readPageNumber(asked.pageNumber);
	if (pageNumber === null) return 'pageNumber must be a whole number from 1';
	const sortColumn = textOf(asked.sortColumn);
	const isKnownColumn = sortColumn === '' || columnNames.includes(sortColumn);
	if (!isKnownColumn) return `sortColumn must be one of the table's columns: ${columnNames.join(', ')}`;
	const direction = textOf(asked.direction) || sortDirections.ascending;
	const isKnownDirection = direction === sortDirections.ascending || direction === sortDirections.descending;
	if (!isKnownDirection) return `direction must be ${sortDirections.ascending} or ${sortDirections.descending}`;
	const search = textOf(asked.search);
	const { longestSearch } = LegacyArchiveRowLimits;
	if (search.length > longestSearch) return `search must be at most ${longestSearch} characters`;
	return { pageNumber, sortColumn: sortColumn || null, isDescending: direction === sortDirections.descending, search };
}

/** The query a page's address asks for. */
export function archiveRowsAskedIn(address: URL): ArchiveRowsAsked {
	const { searchParams } = address;
	return {
		pageNumber: searchParams.get('page') ?? undefined,
		sortColumn: searchParams.get('sort') ?? undefined,
		direction: searchParams.get('direction') ?? undefined,
		search: searchParams.get('search') ?? undefined
	};
}

/** The address of another page of the same query. */
export function archiveRowsHref(tableHref: string, query: ArchiveRowsQuery, pageNumber: number): string {
	const searchParams = new URLSearchParams();
	if (pageNumber !== firstPage) searchParams.set('page', String(pageNumber));
	if (query.sortColumn !== null) searchParams.set('sort', query.sortColumn);
	if (query.isDescending) searchParams.set('direction', sortDirections.descending);
	if (query.search !== '') searchParams.set('search', query.search);
	const queryText = searchParams.toString();
	return queryText === '' ? tableHref : `${tableHref}?${queryText}`;
}

/** How many pages the matching rows fill, never fewer than one. */
export function archiveRowsPageCount(matchingRowCount: number): number {
	return Math.max(firstPage, Math.ceil(matchingRowCount / LegacyArchiveRowLimits.rowsPerPage));
}

function readPageNumber(value: unknown): number | null {
	if (value === undefined || value === null || value === '') return firstPage;
	const pageNumber = Number(value);
	if (!Number.isInteger(pageNumber) || pageNumber < firstPage) return null;
	return pageNumber;
}

function textOf(value: unknown): string {
	if (typeof value !== 'string') return '';
	return value.trim();
}
