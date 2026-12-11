import { describe, expect, it } from 'vitest';
import { taxRegistrationDeadlines } from './taxRegistrationDeadlines';
import { noTaxRegistrations } from './taxRegistrations';

const today = '2026-12-11';

function datesOf(registrations: Partial<typeof noTaxRegistrations>, title: string): string[] {
	const deadlines = taxRegistrationDeadlines({ ...noTaxRegistrations, ...registrations }, today);
	return deadlines.filter((deadline) => deadline.title === title).map((deadline) => deadline.dueOn);
}

describe('the deadlines that follow from what a company is registered for', () => {
	it('gives nothing for a company registered for nothing', () => {
		expect(taxRegistrationDeadlines(noTaxRegistrations, today)).toEqual([]);
	});

	it('files and pays VAT one calendar month and 7 days after each quarter ends', () => {
		expect(datesOf({ vatPeriods: 'quarters_ending_march' }, 'VAT return and payment to HMRC')).toEqual(['2027-02-07', '2027-05-07']);
		expect(datesOf({ vatPeriods: 'quarters_ending_may' }, 'VAT return and payment to HMRC')).toEqual(['2027-01-07', '2027-04-07']);
	});

	it('files VAT every month on monthly returns', () => {
		expect(datesOf({ vatPeriods: 'monthly' }, 'VAT return and payment to HMRC')).toEqual([
			'2027-01-07',
			'2027-02-07',
			'2027-03-07',
			'2027-04-07',
			'2027-05-07',
			'2027-06-07'
		]);
	});

	it('pays PAYE on the 22nd, each month or after each tax quarter', () => {
		expect(datesOf({ payePayments: 'monthly' }, 'PAYE and National Insurance to pay')[0]).toBe('2026-12-22');
		expect(datesOf({ payePayments: 'quarterly' }, 'PAYE and National Insurance to pay')).toEqual(['2027-01-22', '2027-04-22']);
	});

	it('files a CIS return on the 19th of every month, for the tax month ending on the 5th', () => {
		const deadlines = taxRegistrationDeadlines({ ...noTaxRegistrations, isCisContractor: true }, today);
		const [first] = deadlines;
		expect(first.dueOn).toBe('2026-12-19');
		expect(first.detail).toContain('5 December 2026');
		expect(first.sourceUrl).toBe('https://www.gov.uk/what-you-must-do-as-a-cis-contractor/file-your-monthly-returns');
	});
});
