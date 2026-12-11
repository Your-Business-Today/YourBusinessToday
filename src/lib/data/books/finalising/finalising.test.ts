import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { BooksStatement } from '../page/booksStatements';
import { describePeriod, finalisingPeriodOf } from './finalisingPeriod';
import { keptStatementList, keptStatementsOf } from './keptStatements';
import { describeFinalisedPeriods } from './describeFinalised';

const aprilYear = { startMonth: 4, firstPeriod: null };
const today = '2026-12-11';

describe('finalisingPeriodOf', () => {
	it('gives a month that has ended its first and last days', () => {
		expect(finalisingPeriodOf('month', '2026-11', aprilYear, today)).toEqual({ kind: 'month', lastMonth: '2026-11', start: '2026-11-01', end: '2026-11-30' });
	});

	it('takes a quarter only where the financial year’s quarters end', () => {
		expect(finalisingPeriodOf('quarter', '2026-09', aprilYear, today)).toEqual({ kind: 'quarter', lastMonth: '2026-09', start: '2026-07-01', end: '2026-09-30' });
		expect(finalisingPeriodOf('quarter', '2026-10', aprilYear, today)).toContain('does not end a quarter');
	});

	it('takes a year only at the financial year’s end, or the first period’s', () => {
		expect(finalisingPeriodOf('year', '2026-03', aprilYear, today)).toEqual({ kind: 'year', lastMonth: '2026-03', start: '2025-04-01', end: '2026-03-31' });
		expect(finalisingPeriodOf('year', '2026-06', aprilYear, today)).toContain('does not end a financial year');
		const firstPeriod = { startMonth: 4, firstPeriod: { start: '2025-01-15', end: '2026-03-31' } };
		expect(finalisingPeriodOf('year', '2026-03', firstPeriod, today)).toMatchObject({ start: '2025-01-15', end: '2026-03-31' });
	});

	it('refuses a kind it does not know, a month written wrongly, and one not yet ended', () => {
		expect(finalisingPeriodOf('week', '2026-11', aprilYear, today)).toContain('periodKind is one of month, quarter, year');
		expect(finalisingPeriodOf('month', 'Nov', aprilYear, today)).toContain('lastMonth is a month written as 2026-11');
		expect(finalisingPeriodOf('month', '2026-12', aprilYear, today)).toContain('must have ended');
	});

	it('names the period as a person says it', () => {
		expect(describePeriod({ kind: 'quarter', end: '2026-09-30' })).toBe('The quarter to September 2026');
		expect(describePeriod({ kind: 'month', end: '2026-11-30' })).toBe('November 2026');
	});
});

const statement = (key: string): BooksStatement => ({
	key,
	title: key,
	caption: 'At the end',
	nameLabel: 'Account',
	figureLabels: ['Balance'],
	rows: [{ key: '4000', label: '4000 Sales', href: '/entries', weight: 'line', figures: [{ amount: 100, href: '/entries' }] }]
});

describe('keptStatementsOf', () => {
	const kept = keptStatementsOf(['profit-and-loss', 'balance-sheet', 'trial-balance', 'profit-by-project'].map(statement));

	it('keeps the three statements with their figures and no links', () => {
		expect(keptStatementList(kept).map(({ key }) => key)).toEqual(['profit-and-loss', 'balance-sheet', 'trial-balance']);
		const { trialBalance } = kept;
		expect(trialBalance.rows[0]).toMatchObject({ href: null, figures: [{ amount: 100, href: null }] });
	});

	it('refuses to keep a period whose books gave no trial balance', () => {
		expect(() => keptStatementsOf([statement('profit-and-loss')])).toThrow('The books gave no trial-balance to keep.');
	});
});

describe('describeFinalisedPeriods', () => {
	it('says when nothing is finalised', () => {
		expect(describeFinalisedPeriods('Harbour', [], (id) => id)).toBe('Harbour has finalised no period yet.');
	});
});

describe('a finalised period', () => {
	it('is kept by 0352 once for each period and never changed or removed', () => {
		const migration = readFileSync('migrations/0352_books_finalised_periods.sql', 'utf8');
		expect(migration).toContain("period_kind in ('month', 'quarter', 'year')");
		expect(migration).toContain('unique (organisation_id, period_kind, period_start)');
		expect(migration).toContain('before update or delete on public.books_finalised_periods');
	});
});
