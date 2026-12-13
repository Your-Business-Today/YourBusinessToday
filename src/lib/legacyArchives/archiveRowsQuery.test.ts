import { describe, expect, it } from 'vitest';
import { archiveRowsHref, archiveRowsPageCount, readArchiveRowsQuery } from './archiveRowsQuery';

const columns = ['Id', 'Title'];

describe('readArchiveRowsQuery', () => {
	it('reads the first page in the order of the CSV when nothing is asked', () => {
		expect(readArchiveRowsQuery({}, columns)).toEqual({ pageNumber: 1, sortColumn: null, isDescending: false, search: '' });
	});

	it('reads a page sorted by a column of the table and searched', () => {
		const asked = { pageNumber: '3', sortColumn: 'Title', direction: 'descending', search: ' kitchen ' };
		expect(readArchiveRowsQuery(asked, columns)).toEqual({ pageNumber: 3, sortColumn: 'Title', isDescending: true, search: 'kitchen' });
	});

	it('refuses by name a page, a column, a direction or a search it cannot read', () => {
		expect(readArchiveRowsQuery({ pageNumber: '0' }, columns)).toContain('pageNumber');
		expect(readArchiveRowsQuery({ sortColumn: 'Colour' }, columns)).toContain('sortColumn must be one of the table');
		expect(readArchiveRowsQuery({ direction: 'sideways' }, columns)).toContain('direction');
		expect(readArchiveRowsQuery({ search: 'x'.repeat(201) }, columns)).toContain('search must be at most 200 characters');
	});
});

describe('the pages of rows', () => {
	it('keeps the sort and the search on the address of another page', () => {
		const query = { pageNumber: 1, sortColumn: 'Title', isDescending: true, search: 'oak' };
		expect(archiveRowsHref('/t', query, 2)).toBe('/t?page=2&sort=Title&direction=descending&search=oak');
		expect(archiveRowsHref('/t', { ...query, sortColumn: null, isDescending: false, search: '' }, 1)).toBe('/t');
	});

	it('counts at least one page, and fifty rows to a page', () => {
		expect(archiveRowsPageCount(0)).toBe(1);
		expect(archiveRowsPageCount(51)).toBe(2);
	});
});
