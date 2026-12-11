import { describe, expect, it } from 'vitest';
import { cashflowWeekPathOf, costCentreIn, entryRecordPathOf, isLeavingOutProposedIn } from './cashflowWeekPaths';

const organisationId = '00000000-0000-4000-8000-000000000349';

describe('opening the weekly grid to its records', () => {
	it('opens a week keeping the cost centre and the proposed choice', () => {
		const searchParams = new URLSearchParams({ costCentre: 'site-a', proposed: 'out' });
		expect(cashflowWeekPathOf(organisationId, '2026-12-14', searchParams)).toMatch(/\/books\/cashflow\/weeks\/2026-12-14\?costCentre=site-a&proposed=out$/);
		expect(costCentreIn(searchParams)).toBe('site-a');
		expect(isLeavingOutProposedIn(searchParams)).toBe(true);
		expect(isLeavingOutProposedIn(new URLSearchParams())).toBe(false);
	});

	it('opens each figure on the page holding its record', () => {
		expect(entryRecordPathOf(organisationId, { kind: 'invoice', id: 'invoice-1' })).toMatch(/\/books\/invoices\/invoice-1$/);
		expect(entryRecordPathOf(organisationId, { kind: 'bill', id: 'bill-1' })).toMatch(/\/books\/payables$/);
		expect(entryRecordPathOf(organisationId, { kind: 'loan', id: 'loan-1' })).toMatch(/\/books\/loans$/);
	});
});
