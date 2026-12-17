import { describe, expect, it } from 'vitest';
import { CashflowDirections } from '$lib/data/books/cashflow/cashflowItem';
import { receiptsGroup } from '$lib/data/books/cashflow/weeks/cashflowGroups';
import type { WeekEntry } from '$lib/data/books/cashflow/weeks/weekEntry';
import { briefMoneyOf } from './briefMoney';

const wednesday = '2026-12-16';

function entry(day: string, direction: WeekEntry['direction'], amount: number, isProposed = false): WeekEntry {
	const record = { kind: 'invoice' as const, id: `${day}-${amount}` };
	return { day, source: `Sum of ${amount}`, direction, amount, group: receiptsGroup, costCentreId: null, isProposed, record };
}

describe('the money part of the brief', () => {
	const entries = [
		entry('2026-12-14', CashflowDirections.moneyIn, 100.1),
		entry('2026-12-20', CashflowDirections.moneyIn, 50.2),
		entry('2026-12-21', CashflowDirections.moneyIn, 999),
		entry('2026-12-18', CashflowDirections.moneyOut, 30),
		entry('2026-12-17', CashflowDirections.moneyOut, 70, true)
	];
	const money = briefMoneyOf(1234.5, wednesday, entries);

	it('reads the week of today, Monday to Sunday', () => {
		expect(money.weekOf).toBe('2026-12-14');
		expect(money.weekEnds).toBe('2026-12-20');
	});

	it('totals the money due in and out this week to the penny, leaving out next week', () => {
		expect(money.totalIn).toBe(150.3);
		expect(money.dueIn.map((line) => line.day)).toEqual(['2026-12-14', '2026-12-20']);
	});

	it('leaves out a sum only proposed', () => {
		expect(money.totalOut).toBe(30);
		expect(money.dueOut).toHaveLength(1);
	});

	it('carries the cash at bank as read', () => {
		expect(money.cashAtBank).toBe(1234.5);
	});
});
