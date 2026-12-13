import type { ArchivedRequest } from './archivedRequest';

/** The kept columns the register's search looks through, as the portal's search did. */
const searchedColumns = [
	'Title',
	'Description',
	'DrawingRef',
	'RelatedDrawingSpec',
	'ResponseText',
	'InternalNotes',
	'ClientNotes',
	'BasisOfQueries',
	'ResponseActionRequired',
	'ImpactIfLate'
] as const;

/** The address's name for the words searched. */
export const searchQuery = 'search';
const spaces = /\s+/;

/** The words a register's address searches for, as typed. */
export function searchAskedFor(url: URL): string {
	return (url.searchParams.get(searchQuery) ?? '').trim();
}

/** Whether every word searched for is found in the request's reference, number or written columns, in any case. */
export function matchesSearch(request: ArchivedRequest, search: string): boolean {
	const words = search.toLowerCase().split(spaces).filter(Boolean);
	const searchedText = searchedTextOf(request);
	return words.every((word) => searchedText.includes(word));
}

/** The note beneath the search box: how many matched, what is searched, and how many more sit under another status. */
export function searchNoteOf(search: string, matchCount: number, hiddenCount: number): string {
	const matches = `${matchCount} ${matchCount === 1 ? 'match' : 'matches'} for “${search}”`;
	const note = `${matches} · searches subject, description, response, notes and drawing references`;
	if (hiddenCount === 0) return note;
	return `${note} · ${hiddenCount} more under another status`;
}

function searchedTextOf(request: ArchivedRequest): string {
	const written = searchedColumns.map((column) => request.fields[column] ?? '');
	return [request.keptReference, request.displayNumber, ...written].join('\n').toLowerCase();
}
