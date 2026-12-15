import { describe, expect, it } from 'vitest';
import { archivedVariationOf, inRegisterOrder } from './archivedVariation';
import { inStatus, registerTilesOf, statusAskedFor, statusChipsOf, type VariationRow } from './variationRegister';
import { matchesSearch } from './variationSearch';

const madeUp = (variationId: string, number: string, fields: Record<string, string> = {}): VariationRow => ({
	...archivedVariationOf({ VariationOrderQuoteId: variationId, ProjectId: 'mu-project', Number: number, Title: `Made-up ${variationId}`, Status: '0', ...fields }),
	request: null
});

describe('a project variations register', () => {
	it('reads the V-ref once approved and the number before, highest number first', () => {
		const variations = inRegisterOrder([madeUp('a', '2'), madeUp('b', '7', { Status: '2', VariationRef: 'V7' }), madeUp('c', '10')]);
		expect(variations.map((variation) => variation.displayNumber)).toEqual(['V10', 'V7', 'V2']);
	});

	it('shows the approved value once approved and the estimate before', () => {
		const approved = madeUp('a', '1', { Status: '2', EstimatedValue: '100', Value: '120' });
		const quoting = madeUp('b', '2', { EstimatedValue: '90', Value: '' });
		expect([approved.shownValue, quoting.shownValue]).toEqual(['120', '90']);
	});

	it('counts the open and the approved and sums the approved value', () => {
		const variations = [madeUp('a', '1', { Status: '2', Value: '1240.5' }), madeUp('b', '2'), madeUp('c', '3', { Status: '3' })];
		const [count, value] = registerTilesOf(variations);
		expect(count.note).toBe('1 open · 1 approved');
		expect(value.value).toBe('£1,240.50');
	});

	it('chips every stage with its count and keeps the search', () => {
		const variations = [madeUp('a', '1', { Status: '2' }), madeUp('b', '2')];
		const chips = statusChipsOf('/archive/jbb/projects/mu-project/variations', 'roof', variations);
		expect(chips.map((chip) => `${chip.label} ${chip.count}`)).toEqual(['All 2', 'Quoting 1', 'Issued 0', 'Awaiting AI 0', 'Approved 1', 'Rejected 0']);
		expect(chips[4].href).toBe('/archive/jbb/projects/mu-project/variations?status=2&search=roof');
		expect(inStatus(variations, '2').map((variation) => variation.variationId)).toEqual(['a']);
	});

	it('shows every stage when the address names none the register has', () => {
		expect(statusAskedFor(new URL('https://made-up.example/?status=9'))).toBe('all');
		expect(statusAskedFor(new URL('https://made-up.example/?status=3'))).toBe('3');
	});

	it('searches the title in any case', () => {
		expect(matchesSearch(madeUp('a', '1', { Title: 'Made-up ROOF light' }), 'roof')).toBe(true);
		expect(matchesSearch(madeUp('b', '2'), 'roof')).toBe(false);
	});
});
