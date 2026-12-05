import { describe, expect, it } from 'vitest';
import { mapSearchHref } from './mapSearch';

describe('showing one firm on a map', () => {
	it('searches the map for the firm\'s address', () => {
		expect(mapSearchHref('1 High Street, Kingston, KT1 1AA')).toBe('https://www.google.com/maps/search/?api=1&query=1+High+Street%2C+Kingston%2C+KT1+1AA');
	});

	it('offers nothing for a firm with no address', () => {
		expect(mapSearchHref('  ')).toBeNull();
	});
});
