import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildCashflowWeeks } from '../weeks/cashflowWeeks';
import { forecastWeekCount, forecastWeeksFrom } from '../weeks/forecastWeeks';
import { bankWeeksOf } from './bankWeeks';
import type { CashflowSnapshot } from './cashflowSnapshot';
import { describeForecastAgainstActual } from './describeCashflowSnapshots';
import { scoreOf, weeksAgainstActual } from './forecastAgainstActual';

const side = (journalDate: string, debit: number, credit: number) => ({ journalId: journalDate, journalDate, description: '', debit, credit });
const sides = [side('2026-11-30', 1000, 0), side('2026-12-02', 500, 0), side('2026-12-04', 0, 300), side('2026-12-08', 0, 50)];

const forecastWeek = (moneyIn: number, moneyOut: number) => {
	const entries = [
		{ day: '2026-11-30', source: 'in', direction: 'in' as const, amount: moneyIn, group: 'receipts' as const, costCentreId: null, isProposed: false, record: { kind: 'item' as const, id: 'a' } },
		{ day: '2026-11-30', source: 'out', direction: 'out' as const, amount: moneyOut, group: 'overheads' as const, costCentreId: null, isProposed: false, record: { kind: 'item' as const, id: 'b' } }
	];
	return buildCashflowWeeks({ openingBalance: 0, isCountingProposed: false }, forecastWeeksFrom('2026-11-30'), entries).weeks;
};

const snapshot = (weeks = forecastWeek(1500, 300)): CashflowSnapshot => ({ id: 'snapshot-1', weekOf: '2026-11-30', takenOn: '2026-11-30', openingBalance: 0, weeks });

describe('what the bank shows for each week', () => {
	it('adds up the money in and out of the Bank account in the week, and the cash at its end', () => {
		const [week] = bankWeeksOf(sides, ['2026-11-30']);
		expect(week).toEqual({ weekOf: '2026-11-30', moneyIn: 1500, moneyOut: 300, net: 1200, closingBalance: 1200 });
	});
});

describe('a finished week against its forecast', () => {
	it('scores 100 when the forecast net is the bank net, less as the gap grows, and never below nothing', () => {
		const [actual] = bankWeeksOf(sides, ['2026-11-30']);
		const [exact] = forecastWeek(1500, 300);
		const [halfOut] = forecastWeek(300, 0);
		const [farOut] = forecastWeek(0, 5000);
		expect(scoreOf(exact, actual)).toBe(100);
		expect(scoreOf(halfOut, actual)).toBe(50);
		expect(scoreOf(farOut, actual)).toBe(0);
	});

	it('is set against the bank only once it has ended, latest first', () => {
		const [actual] = bankWeeksOf(sides, ['2026-11-30']);
		expect(weeksAgainstActual([snapshot()], [actual], '2026-12-06')).toEqual([]);
		const [finished] = weeksAgainstActual([snapshot()], [actual], '2026-12-07');
		expect(finished).toMatchObject({ weekOf: '2026-11-30', snapshotId: 'snapshot-1', score: 100 });
		expect(describeForecastAgainstActual('Acme', [finished], [snapshot()])).toContain('scored 100 out of 100 on average');
	});
});

describe('a snapshot', () => {
	it('is kept by 0350 with its thirteen weeks, from a Monday, and never rewritten', () => {
		const migration = readFileSync('migrations/0350_books_cashflow_snapshots.sql', 'utf8');
		expect(migration).toContain(`jsonb_array_length(weeks) = ${forecastWeekCount}`);
		expect(migration).toContain('extract(isodow from week_of) = 1');
		expect(migration).toContain('before update on public.books_cashflow_snapshots');
	});
});
