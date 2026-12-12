import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { madeUpStaffRecordId } from '../madeUp/madeUpStaffRegister';
import { madeUpPayPeriodId } from '../madeUp/madeUpStaffPayRun';
import { payslipsHolding } from '../madeUp/madeUpPayslipRun';
import type { PageAgreement } from './pageAgreement';

const payslipsAddress = `/organisations/${madeUpOrganisationId}/staff/${madeUpStaffRecordId}/payslips`;

export const staffPayslipsAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/staff/[staffMemberId=uuid]/payslips',
	agreed: "One person's payslips, latest first, each from the period's approved figures with its net pay, and their P60s and P45s.",
	visits: [
		{
			name: 'with an approved payslip and a P60',
			address: payslipsAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => payslipsHolding(true),
			mustShow: ['Payslips: Priya Nair', '£2,329.06', 'Not told yet', 'P60s and P45s', 'P60'],
			mustOffer: ['1 Nov 2026 to 30 Nov 2026, paid 27 Nov 2026', 'P60 for 2025 to 2026']
		},
		{
			name: 'before any pay is approved',
			address: payslipsAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => payslipsHolding(false),
			mustShow: ['Payslips: Priya Nair', 'No payslip is ready yet.', 'No P60 or P45 is kept on this record yet.'],
			mustOffer: ['Priya Nair'],
			rowsAreOnlyRead: 'Both tables are empty and say why; the way on is back to the record, where the P60s and P45s are kept.'
		}
	]
};

export const staffPayslipAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/staff/[staffMemberId=uuid]/payslips/[payPeriodId=uuid]',
	agreed: 'One payslip: what the person was paid and each deduction, what the company paid on top, and the payslip PDF, which a director keeps.',
	visits: [
		{
			name: 'an approved payslip with no PDF yet, seen by a director',
			address: `${payslipsAddress}/${madeUpPayPeriodId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => payslipsHolding(true),
			mustShow: ['1 Nov 2026 to 30 Nov 2026', 'Approved 26 Nov 2026', '£2,329.06', 'What the company paid on top', 'Payslip PDF'],
			mustOffer: ['Keep the payslip'],
			rowsAreOnlyRead: 'A payslip is read, not changed; the one thing to do is keep its PDF in the panel beneath.'
		}
	]
};
