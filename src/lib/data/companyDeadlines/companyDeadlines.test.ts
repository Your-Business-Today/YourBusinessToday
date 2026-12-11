import { describe, expect, it } from 'vitest';
import { companyDeadlines } from './companyDeadlines';
import { deadlineOrigins } from './companyDeadline';
import type { CompanyStatutoryDates } from './companyStatutoryDates';

const yearEndFiledLastMarch: CompanyStatutoryDates = {
	companyNumber: '12345678',
	accountsNextDueOn: '2027-12-31',
	accountsNextMadeUpTo: '2027-03-31',
	lastAccountsMadeUpTo: '2026-03-31',
	isAccountsOverdue: false,
	confirmationNextDueOn: '2027-05-14',
	confirmationNextMadeUpTo: '2027-04-30',
	isConfirmationOverdue: false
};

const today = '2026-12-11';

describe('the deadlines a company’s dates give', () => {
	it('lists the accounts and confirmation statement from Companies House, and Corporation Tax for both year ends, soonest first', () => {
		const deadlines = companyDeadlines(yearEndFiledLastMarch, today);
		expect(deadlines.map((deadline) => [deadline.title, deadline.dueOn])).toEqual([
			['Corporation Tax to pay', '2027-01-01'],
			['Company Tax Return to HMRC', '2027-03-31'],
			['Confirmation statement to Companies House', '2027-05-14'],
			['Annual accounts to Companies House', '2027-12-31'],
			['Corporation Tax to pay', '2028-01-01'],
			['Company Tax Return to HMRC', '2028-03-31']
		]);
	});

	it('drops the Corporation Tax dates already past and keeps an overdue filing with its mark', () => {
		const overdue = { ...yearEndFiledLastMarch, accountsNextDueOn: '2026-12-01', isAccountsOverdue: true, lastAccountsMadeUpTo: '2025-03-31' };
		const deadlines = companyDeadlines(overdue, today);
		const accounts = deadlines.find((deadline) => deadline.key === 'annual_accounts');
		expect(accounts?.isOverdue).toBe(true);
		expect(deadlines.some((deadline) => deadline.dueOn === '2026-01-01')).toBe(false);
	});

	it('says where each date comes from and cites the rule', () => {
		const [payment] = companyDeadlines(yearEndFiledLastMarch, today);
		expect(payment.origin).toBe(deadlineOrigins.workedOut);
		expect(payment.sourceUrl).toBe('https://www.gov.uk/pay-corporation-tax');
		expect(payment.detail).toContain('31 March 2026');
	});

	it('gives nothing for a company whose register holds no dates', () => {
		const blank = { ...yearEndFiledLastMarch, accountsNextDueOn: null, accountsNextMadeUpTo: null, lastAccountsMadeUpTo: null, confirmationNextDueOn: null };
		expect(companyDeadlines(blank, today)).toEqual([]);
	});
});
