import { describe, expect, it } from 'vitest';
import { archivedVariationOf } from './archivedVariation';
import { variationLinesOf } from './variationLines';

const reportLine = (description: string, displayOrder: string, more: Record<string, string> = {}) => ({
	ElementType: '3',
	VariationRef: 'V4',
	CostCode: 'MU-1',
	Description: description,
	Quantity: '2',
	Rate: '10.25',
	DisplayOrder: displayOrder,
	...more
});

describe("a variation's line items", () => {
	it("reads the Valuation Report's lines under its V-ref once approved, in report order", () => {
		const approved = archivedVariationOf({ Status: '2', VariationRef: 'V4', Number: '4' });
		const lines = [reportLine('second', '2'), reportLine('first', '1'), reportLine('other ref', '0', { VariationRef: 'V5' }), reportLine('not a variation', '0', { ElementType: '1' })];
		const read = variationLinesOf(approved, lines);
		expect(read.lines.map((line) => line.description)).toEqual(['first', 'second']);
		expect(read.total).toBe(41);
		expect(read.note).toBe('On the Valuation Report as V4');
	});

	it('reads its own build-up before approval', () => {
		const draftLinesJson = JSON.stringify([{ costCode: 'MU-2', description: 'made-up kerb', quantity: 3, rate: 50 }]);
		const quoting = archivedVariationOf({ Status: '0', Number: '5', DraftLinesJson: draftLinesJson });
		const read = variationLinesOf(quoting, [reportLine('ignored', '1')]);
		expect(read.lines).toEqual([{ position: 0, costCode: 'MU-2', description: 'made-up kerb', quantity: 3, rate: 50, amount: 150 }]);
		expect(read.note).toBe('Written to the Valuation Report on approval');
	});

	it('has no lines when nothing was built up', () => {
		expect(variationLinesOf(archivedVariationOf({ Status: '1', Number: '6' }), []).lines).toEqual([]);
	});
});
