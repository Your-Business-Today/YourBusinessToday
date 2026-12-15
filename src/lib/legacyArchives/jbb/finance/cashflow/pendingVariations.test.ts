import { describe, expect, it } from 'vitest';
import { pendingVariationsOf, potentialValueOf } from './pendingVariations';

describe('the variations not yet decided', () => {
	const variations = [
		{ Status: '1', Number: '7', Title: 'Made-up lantern', EstimatedValue: '900.0000' },
		{ Status: '2', Number: '2', Title: 'Made-up approved gate', EstimatedValue: '400.0000' },
		{ Status: '0', Number: '3', Title: 'Made-up porch', EstimatedValue: '' }
	];

	it('lists quoting, issued and awaiting an instruction, in number order', () => {
		const pending = pendingVariationsOf(variations);
		expect(pending.map((variation) => variation.statusName)).toEqual(['Quoting', 'Issued']);
		expect(pending[0].value).toBeNull();
	});

	it('adds up only the variations that carry an estimate', () => {
		expect(potentialValueOf(pendingVariationsOf(variations))).toBe(900);
	});
});
