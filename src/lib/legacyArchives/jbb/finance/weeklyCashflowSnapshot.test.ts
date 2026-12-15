import { describe, expect, it } from 'vitest';
import { snapshotAsAt, snapshotOf } from './weeklyCashflowSnapshot';

const keptGrid = JSON.stringify({
	WeekStart: '2026-10-19T00:00:00Z',
	TakenAt: '2026-10-19T06:20:00Z',
	OpeningBalance: 1000.5,
	CellStarts: ['2026-10-19T00:00:00Z'],
	LaterIndex: 1,
	Bands: [{ Band: 'ClientInvoices', Label: 'Client invoices', IsCashIn: true, TotalsByCell: [500], Lines: [{ Label: 'Made-up client', Highlight: 'None', AmountsByCell: [500], AtRiskByCell: [0] }] }],
	NetByCell: [500],
	ClosingByCell: null,
	AtRiskByCell: [0],
	ClosingIncludingAtRiskByCell: null
});

describe('a stored weekly cashflow', () => {
	it('reads the grid the portal kept, its figures as kept', () => {
		const snapshot = snapshotOf(keptGrid);
		expect(snapshot?.openingBalance).toBe(1000.5);
		expect(snapshot?.closingByCell).toBeNull();
		expect(snapshot?.bands[0].lines[0].label).toBe('Made-up client');
	});

	it('reads nothing from text that is not a grid', () => {
		expect(snapshotOf('not a grid')).toBeNull();
	});

	it("reads a chosen day's own week, else the latest before it", () => {
		const first = snapshotOf(keptGrid);
		const second = { ...first!, weekStart: '2026-10-26T00:00:00Z' };
		expect(snapshotAsAt([first!, second], '2026-10-30')).toBe(second);
		expect(snapshotAsAt([first!, second], '2026-10-21')).toBe(first);
		expect(snapshotAsAt([first!, second], '2026-10-18')).toBeNull();
	});
});
