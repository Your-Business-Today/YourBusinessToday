import { describe, expect, it } from 'vitest';
import { financialsColumns } from './financialsColumns';
import type { LineFigures } from './lineFigures';

const figures: LineFigures = {
	contractSales: 11000, salesCompletion: 50, claim: 5500, target: 10000, workOrders: 6000, nonWorkOrder: 300,
	committed: 6300, drawdown: 3700, overspend: 0, forecast: 10000, profitLoss: 700, costCompletion: 62.5,
	costOfSales: 300, isAllFinalised: false, isAnyFinalised: false, hasAnyValue: true
};
const column = (key: string) => financialsColumns.find((candidate) => candidate.key === key)!;

describe('the financials columns', () => {
	it('reads across in the portal order, money in whole pounds and percentages trimmed', () => {
		expect(financialsColumns.map((candidate) => candidate.textOf(figures, false))).toEqual([
			'£11,000', '50%', '£5,500', '£10,000', '£6,000', '£300', '£6,300', '£3,700', '£0', '£10,000', '—', '62.5%', '£300'
		]);
	});

	it('shows profit only once a code is locked, and dashes drawdown and overspend once every code is', () => {
		const locked = { ...figures, isAllFinalised: true, isAnyFinalised: true };
		expect(column('profitLoss').textOf(locked, false)).toBe('£700');
		expect(column('profitLoss').toneOf(locked, false)).toBe('positive');
		expect(column('drawdown').textOf(locked, false)).toBe('—');
		expect(column('overspend').textOf(locked, false)).toBe('—');
	});

	it('always writes the total row out in full', () => {
		expect(column('profitLoss').textOf(figures, true)).toBe('£700');
		expect(column('drawdown').textOf({ ...figures, isAllFinalised: true }, true)).toBe('£3,700');
	});
});
