import { describe, expect, it } from 'vitest';
import { accuracySummaryOf, accuracyWeeksOf, weeksOutOf } from './weeklyCashflowAccuracy';
import type { WeeklyCashflowSnapshot } from './weeklyCashflowSnapshot';

const madeUpSnapshot = (weekStart: string, openingBalance: number): WeeklyCashflowSnapshot => ({
	weekStart,
	takenAt: weekStart,
	openingBalance,
	cellStarts: ['2026-10-19T00:00:00Z', '2026-10-26T00:00:00Z'],
	laterIndex: 2,
	bands: [
		{ label: 'Client invoices', isCashIn: true, totalsByCell: [500, 0], lines: [] },
		{ label: 'Suppliers', isCashIn: false, totalsByCell: [200, 100], lines: [] }
	],
	netByCell: [300, -100],
	closingByCell: [1300, 1200],
	atRiskByCell: [0, 0],
	closingIncludingAtRiskByCell: [1300, 1200]
});

const forecast = madeUpSnapshot('2026-10-19T00:00:00Z', 1000);
const nextMonday = madeUpSnapshot('2026-10-26T00:00:00Z', 1250);

describe('the forecast against the bank', () => {
	it('reads four weeks out unless eight or twelve are asked for', () => {
		expect(weeksOutOf(null)).toBe(4);
		expect(weeksOutOf('8')).toBe(8);
		expect(weeksOutOf('5')).toBe(4);
	});

	it("takes a week's actual closing from the next Monday's opening balance", () => {
		const [first, second] = accuracyWeeksOf(forecast, [forecast, nextMonday], 4);
		expect(first).toMatchObject({ forecastIn: 500, forecastOut: 200, forecastNet: 300, actualNet: 250, actualClosing: 1250, variance: -50 });
		expect(second).toMatchObject({ weeksOut: 2, actualClosing: null, variance: null });
	});

	it('says how far the closing balance missed, and that later weeks are still to come', () => {
		const weeks = accuracyWeeksOf(forecast, [forecast, nextMonday], 4);
		expect(accuracySummaryOf(weeks, 4)).toBe(
			'Closing balance 4 weeks out missed by — (not yet known), on average by £50.00 a week. ' +
				'Weeks still to come read Not yet; each is filled in by the Monday after it.'
		);
	});
});
