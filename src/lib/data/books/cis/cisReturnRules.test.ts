import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cisDueDaysOf } from './cisReturn';
import { cisContractorPatterns } from './cisReturnRules';
import { cisReturnMonthsOf } from './cisReturnMonths';

describe('when a tax month’s return is due', () => {
	it('is the 19th, and its deductions the 22nd, of the month the tax month ends in', () => {
		expect(cisDueDaysOf('2027-01')).toEqual({ returnDueOn: '2027-01-19', paymentDueOn: '2027-01-22' });
	});
});

describe('the tax months the returns are listed for', () => {
	it('are the twelve to today’s, the latest first, across the new year', () => {
		const months = cisReturnMonthsOf('2026-12-14', [], new Map()).map((month) => month.taxMonth);
		expect(months).toHaveLength(12);
		expect(months.slice(0, 3)).toEqual(['2027-01', '2026-12', '2026-11']);
		expect(months.at(-1)).toBe('2026-02');
	});
});

describe('0452 holds the same shapes as the door', () => {
	const migration = readFileSync('migrations/0452_books_cis_returns.sql', 'utf8');

	it('allows the same employer and Accounts Office references', () => {
		expect(migration).toContain(`employer_reference ~ '${cisContractorPatterns.employerReference.source.replace('\\/', '/')}'`);
		expect(migration).toContain(`accounts_office_reference ~ '${cisContractorPatterns.accountsOfficeReference.source}'`);
	});
});
