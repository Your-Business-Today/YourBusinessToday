import { describe, expect, it } from 'vitest';
import { madeUpStockTables } from '$lib/tests/pageChecks/madeUp/madeUpJbbArchiveStock';
import { billTotalOf, boqLinesOf } from './boqLines';
import { costCodesOf } from './costCodes';
import { inventoryOf } from './inventoryItems';
import { ratesOf, staleCountOf } from './rateLibrary';

const { BoqLineItems = [], InventoryItems = [], CostCenters = [], Rates = [], Subcontractors = [] } = madeUpStockTables;

describe('the archived bill of quantities', () => {
	it('names each supplier and totals the bill to the penny', () => {
		const lines = boqLinesOf(BoqLineItems, Subcontractors);
		const [first, second] = lines;
		expect(first).toEqual(expect.objectContaining({ discipline: 'Structural', quantity: '12.5', rate: '£40.00', total: '£500.00', supplier: 'Made-up Merchants', status: 'Ordered' }));
		expect(second).toEqual(expect.objectContaining({ supplier: '', status: 'Needed' }));
		expect(billTotalOf(lines)).toBe('£755.00');
	});
});

describe('the archived inventory', () => {
	it('lists the newest number first with its reference', () => {
		expect(inventoryOf(InventoryItems).map((item) => item.reference)).toEqual(['INV-0002', 'INV-0001']);
	});
});

describe('the archived cost codes', () => {
	it('shows the retired codes only when asked for', () => {
		expect(costCodesOf(CostCenters, false).map((code) => code.code)).toEqual(['MU-BRK']);
		expect(costCodesOf(CostCenters, true).map((code) => code.code)).toEqual(['MU-BRK', 'MU-OLD']);
	});
});

describe('the archived rate library', () => {
	it('sorts by trade and counts the rates stale on the day the export was taken', () => {
		expect(ratesOf(Rates).map((rate) => rate.trade)).toEqual(['Made-up carpentry', 'Made-up masonry']);
		expect(staleCountOf(Rates, '2026-12-10T09:00:00Z')).toBe(1);
	});
});
