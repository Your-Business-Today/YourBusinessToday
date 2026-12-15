import { describe, expect, it } from 'vitest';
import { accuracyWeekLabelOf, missToneOf, pendingAmountOf } from './weeklyCashflowAccuracyCells';
import { gridFigureOf, gridFigureToneOf, gridLineClassesOf } from './weeklyCashflowGridCells';
import type { AccuracyWeek } from './weeklyCashflowAccuracy';
import type { GridRow } from './weeklyCashflowGrid';

const line: GridRow = { key: 'l', kind: 'line', label: 'Made-up', amounts: [500, 0], atRisk: [500, 0], isAtRisk: true };
const balance: GridRow = { key: 'b', kind: 'balance', label: 'Closing balance', amounts: [-200, 300], atRisk: [], isAtRisk: false };

describe('the weekly cashflow cells', () => {
	it('signs a balance row and writes a line in whole pounds', () => {
		expect(gridFigureOf(balance, 1)).toBe('+£300');
		expect(gridFigureOf(line, 0)).toBe('£500');
		expect(gridFigureOf(line, 1)).toBe('—');
	});

	it('draws red where money is at risk or a balance falls below nothing', () => {
		expect(gridFigureToneOf(line, 0)).toBe('negative');
		expect(gridFigureToneOf(line, 1)).toBe('plain');
		expect(gridFigureToneOf(balance, 0)).toBe('negative');
		expect(gridLineClassesOf(line)).toBe('pl-6 text-negative');
	});

	it('reads Not yet until the bank has said, and a miss below the forecast red', () => {
		const week = { weekStart: '2026-10-19T00:00:00Z', weeksOut: 1, variance: -50 } as AccuracyWeek;
		expect(accuracyWeekLabelOf(week)).toBe('19 Oct 2026 · 1 out');
		expect(pendingAmountOf(null)).toBe('Not yet');
		expect(missToneOf(week)).toBe('negative');
	});
});
