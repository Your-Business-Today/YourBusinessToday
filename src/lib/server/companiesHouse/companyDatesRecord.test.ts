import { describe, expect, it } from 'vitest';
import { parseCompanyDates } from './companyDatesRecord';

describe('the dates a Companies House profile gives', () => {
	it('reads the next accounts, the last year end and the next confirmation statement', () => {
		const body = {
			company_number: '12345678',
			accounts: { next_due: '2027-12-31', next_made_up_to: '2027-03-31', overdue: false, last_accounts: { made_up_to: '2026-03-31' } },
			confirmation_statement: { next_due: '2027-05-14', next_made_up_to: '2027-04-30', overdue: true }
		};
		expect(parseCompanyDates(body)).toEqual({
			companyNumber: '12345678',
			accountsNextDueOn: '2027-12-31',
			accountsNextMadeUpTo: '2027-03-31',
			lastAccountsMadeUpTo: '2026-03-31',
			isAccountsOverdue: false,
			confirmationNextDueOn: '2027-05-14',
			confirmationNextMadeUpTo: '2027-04-30',
			isConfirmationOverdue: true
		});
	});

	it('reads a profile with no filings due as no dates', () => {
		const dates = parseCompanyDates({ company_number: '00000001' });
		expect(dates.accountsNextDueOn).toBeNull();
		expect(dates.confirmationNextDueOn).toBeNull();
		expect(dates.isAccountsOverdue).toBe(false);
	});
});
