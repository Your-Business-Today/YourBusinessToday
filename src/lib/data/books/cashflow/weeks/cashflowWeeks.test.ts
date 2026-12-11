import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { CashflowItem } from '../cashflowItem';
import { cashflowGroups, dayOfMonthLimits, readItemPlacing } from './cashflowGroups';
import { buildCashflowWeeks, firstWeekOverdrawn } from './cashflowWeeks';
import { forecastWeeksFrom, lastDayOfWeeks, mondayOf } from './forecastWeeks';
import { weekEntriesOfItems } from './weekEntriesOfSources';

const item = (id: string, direction: 'in' | 'out', amount: number): CashflowItem => ({ id, title: id, direction, amount, repeats: 'monthly', firstMonth: '2026-12', lastMonth: null, notes: '' });

describe('the thirteen weeks', () => {
	it('start on the Monday of the week read in, and end on a Sunday', () => {
		expect(mondayOf('2026-12-11')).toBe('2026-12-07');
		expect(mondayOf('2026-12-13')).toBe('2026-12-07');
		const weeks = forecastWeeksFrom('2026-12-11');
		expect(weeks).toHaveLength(13);
		expect(lastDayOfWeeks(weeks)).toBe('2027-03-07');
	});

	it('land each item on its day of the month, in its group, or in receipts or overheads until placed', () => {
		const weeks = forecastWeeksFrom('2026-12-11');
		const span = { firstDay: weeks[0], lastDay: lastDayOfWeeks(weeks) };
		const placings = new Map([['rent', { group: 'staff' as const, dayOfMonth: 15, isProposed: false }]]);
		const entries = weekEntriesOfItems({ items: [item('rent', 'out', 900), item('fees', 'in', 400)], placings, costCentres: new Map() }, span);
		expect(entries.filter((entry) => entry.source === 'rent').map((entry) => entry.day)).toEqual(['2026-12-15', '2027-01-15', '2027-02-15']);
		expect(entries.find((entry) => entry.source === 'fees')).toMatchObject({ day: '2027-01-01', group: 'receipts' });
		const grid = buildCashflowWeeks({ openingBalance: 100, isCountingProposed: true }, weeks, entries);
		const [, secondWeek] = grid.weeks;
		expect(secondWeek).toMatchObject({ weekOf: '2026-12-14', moneyOut: 900, closingBalance: -800, groups: { staff: 900 } });
		expect(firstWeekOverdrawn(grid)).toBe('2026-12-14');
	});

	it('shows no balance when it is one cost centre alone', () => {
		const [onlyWeek] = buildCashflowWeeks({ openingBalance: null, isCountingProposed: true }, ['2026-12-07'], []).weeks;
		expect(onlyWeek.closingBalance).toBeNull();
	});
});

describe('placing an item', () => {
	it('takes a group and a day every month has, refusing others', () => {
		expect(readItemPlacing({ group: 'labour', dayOfMonth: 28 })).toEqual({ group: 'labour', dayOfMonth: 28, isProposed: false });
		expect(readItemPlacing({ group: 'labour', isProposed: 'yes' })).toContain('isProposed');
		expect(readItemPlacing({ group: 'wages', dayOfMonth: 1 })).toContain('group is one of');
		expect(readItemPlacing({ group: 'labour', dayOfMonth: 31 })).toContain('dayOfMonth');
	});

	it('is held to the same list and days by 0348', () => {
		const migration = readFileSync('migrations/0348_books_cashflow_item_groups.sql', 'utf8');
		expect(migration).toContain(`cashflow_group in (${cashflowGroups.map((group) => `'${group}'`).join(', ')})`);
		expect(migration).toContain(`day_of_month between ${dayOfMonthLimits.first} and ${dayOfMonthLimits.last}`);
	});
});
