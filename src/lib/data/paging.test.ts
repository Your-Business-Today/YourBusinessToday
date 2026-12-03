import { describe, expect, it } from 'vitest';
import { itemsOnPage, pageCountOf } from './paging';

describe('paging', () => {
	it('counts one page for an empty list and rounds a part page up', () => {
		expect(pageCountOf(0, 10)).toBe(1);
		expect(pageCountOf(63, 10)).toBe(7);
	});

	it('shows the items of the page asked for', () => {
		const items = Array.from({ length: 23 }, (_, index) => index);
		expect(itemsOnPage(items, 3, 10)).toEqual([20, 21, 22]);
	});
});
