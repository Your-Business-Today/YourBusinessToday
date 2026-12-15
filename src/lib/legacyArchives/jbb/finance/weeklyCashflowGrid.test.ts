import { describe, expect, it } from 'vitest';
import { gridCellsOf, gridRowsOf } from './weeklyCashflowGrid';
import type { WeeklyCashflowSnapshot } from './weeklyCashflowSnapshot';

const madeUpSnapshot = (atRisk: number[]): WeeklyCashflowSnapshot => ({
	weekStart: '2026-10-19T00:00:00Z',
	takenAt: '2026-10-19T06:20:00Z',
	openingBalance: 1000,
	cellStarts: ['2026-10-19T00:00:00Z', '2026-10-26T00:00:00Z', '2027-01-01T00:00:00Z'],
	laterIndex: 2,
	bands: [
		{
			label: 'Client invoices',
			isCashIn: true,
			totalsByCell: [500, 0, 0],
			lines: [{ label: 'Made-up client', highlight: 'None', amountsByCell: [500, 0, 0], atRiskByCell: atRisk }]
		}
	],
	netByCell: [500, 0, 0],
	closingByCell: [1500, 1500, 1500],
	atRiskByCell: atRisk,
	closingIncludingAtRiskByCell: [1500, 1500, 1500]
});

describe('the stored weekly cashflow grid', () => {
	it('heads the weeks by their Monday and the later months by their month', () => {
		const cells = gridCellsOf(madeUpSnapshot([0, 0, 0]));
		expect(cells.map(({ heading }) => heading)).toEqual(['19 Oct', '26 Oct', 'Jan 27']);
		expect(cells.map(({ isFirstMonth }) => isFirstMonth)).toEqual([false, false, true]);
	});

	it('lists each band and its lines, then net movement and the closing balance', () => {
		const rows = gridRowsOf(madeUpSnapshot([0, 0, 0]));
		expect(rows.map(({ label }) => label)).toEqual(['Client invoices', 'Made-up client', 'Net movement', 'Closing balance']);
	});

	it('adds the at-risk rows and marks the line at risk once anything is', () => {
		const rows = gridRowsOf(madeUpSnapshot([200, 0, 0]));
		expect(rows.map(({ label }) => label).slice(-2)).toEqual(['At risk', 'Closing balance with at risk']);
		expect(rows[1].isAtRisk).toBe(true);
	});
});
