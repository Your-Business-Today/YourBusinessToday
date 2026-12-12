import { describe, expect, it } from 'vitest';
import { weekEntriesOfStaffPay } from './payCashflow';
import { payeOwedByDueDay, withPayeOwed } from './payeOwed';
import type { ApprovedPay } from './approvedPay';
import type { CompanyDeadline } from '../../companyDeadlines/companyDeadline';

const november: ApprovedPay = {
	period: { id: 'november', firstDay: '2026-11-01', lastDay: '2026-11-30', payDay: '2026-11-27' },
	payPeriodId: 'november',
	payDay: '2026-11-27',
	versionId: 'v1',
	versionNumber: 1,
	amounts: { wages: 3000, employerNi: 345.6, employerPension: 90, netPay: 2329.06, hmrc: 886.04, pensionOwed: 210, otherDeductions: 10.5 }
};

const paye: CompanyDeadline = {
	key: 'paye_payment_2026-12-22',
	title: 'PAYE and National Insurance to pay',
	dueOn: '2026-12-22',
	detail: 'For the tax month ending 5 December 2026.',
	isOverdue: false,
	isDone: false,
	origin: 'worked_out' as CompanyDeadline['origin'],
	sourceUrl: '',
	ruleCheckedOn: ''
};

describe('approved pay in the weekly cashflow', () => {
	it('pays net pay on pay day, HMRC and the pension on the 22nd, in the Staff group', () => {
		const entries = weekEntriesOfStaffPay([november], 'monthly', { firstDay: '2026-11-23', lastDay: '2027-02-21' });
		expect(entries.map((entry) => [entry.day, entry.amount, entry.group])).toEqual([
			['2026-11-27', 2329.06, 'staff'],
			['2026-12-22', 886.04, 'staff'],
			['2026-12-22', 210, 'staff']
		]);
		expect(entries[0].record).toEqual({ kind: 'pay_period', id: 'november' });
	});

	it('leaves out a payment outside the weeks', () => {
		expect(weekEntriesOfStaffPay([november], 'monthly', { firstDay: '2026-12-01', lastDay: '2026-12-21' })).toEqual([]);
	});
});

describe('what approved pay owes HMRC on the PAYE deadline', () => {
	it('is said on the deadline the calendar already works out, and adds none', () => {
		const owed = payeOwedByDueDay([november], 'monthly');
		const [deadline] = withPayeOwed([paye], owed);
		expect(deadline.detail).toBe('For the tax month ending 5 December 2026. £886.04 is owed from approved staff pay.');
		expect(withPayeOwed([{ ...paye, dueOn: '2027-01-22', key: 'paye_payment_2027-01-22' }], owed)[0].detail).toBe(paye.detail);
	});
});
