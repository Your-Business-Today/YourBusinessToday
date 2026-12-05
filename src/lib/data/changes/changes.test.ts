import { describe, expect, it } from 'vitest';
import { companyChangesOf } from './companyChanges';
import { heldCompanyNumbersOf, officerChangesOf } from './officerChanges';

describe("a company's changes", () => {
	it('lists its filings and warning flags together, newest first, the flag without the company name', () => {
		const filings = [
			{ transactionId: 'a1', filedOn: '2026-09-30', kind: 'accounts' as const, sentence: 'Accounts for a small company made up to 31 Dec 2025' },
			{ transactionId: 'b2', filedOn: '2026-11-02', kind: 'officer_appointed' as const, sentence: 'Appointment of Mr Ted Crilly as a director' }
		];
		const flags = [{ id: 'e1', createdAt: '2026-10-15T07:01:00+00:00', detail: 'CRAGGY LTD: accounts overdue' }];
		expect(companyChangesOf(filings, flags)).toEqual([
			{ key: 'b2', happenedOn: '2026-11-02', label: 'Director appointed', sentence: 'Appointment of Mr Ted Crilly as a director' },
			{ key: 'e1', happenedOn: '2026-10-15', label: 'Warning flag', sentence: 'accounts overdue' },
			{ key: 'a1', happenedOn: '2026-09-30', label: 'Accounts', sentence: 'Accounts for a small company made up to 31 Dec 2025' }
		]);
	});
});

describe("a person's changes", () => {
	it('lists each appointment and each resignation, newest first', () => {
		const seats = [
			{ companyNumber: '01234567', companyName: 'CRAGGY LTD', officerRole: 'director', appointedOn: '2019-04-01', resignedOn: '2025-06-30' },
			{ companyNumber: '07654321', companyName: 'PAROCHIAL LTD', officerRole: 'corporate-secretary', appointedOn: '2024-01-15', resignedOn: '' }
		];
		expect(officerChangesOf(seats).map((change) => `${change.happenedOn} ${change.label}: ${change.sentence}`)).toEqual([
			'2025-06-30 Resigned: Director of CRAGGY LTD (01234567)',
			'2024-01-15 Appointed: Corporate secretary of PAROCHIAL LTD (07654321)',
			'2019-04-01 Appointed: Director of CRAGGY LTD (01234567)'
		]);
		expect(heldCompanyNumbersOf(seats)).toEqual(['07654321']);
	});
});
