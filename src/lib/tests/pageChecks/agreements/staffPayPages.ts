import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { madeUpPayPeriodId, staffPayHolding } from '../madeUp/madeUpStaffPayRun';
import type { PageAgreement } from './pageAgreement';

const payAddress = `/organisations/${madeUpOrganisationId}/staff/pay`;

export const staffPayAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/staff/pay',
	agreed:
		"A director's list of pay periods, latest first, with where each stands, a way to open the next one, and the ledger accounts approved pay posts to.",
	visits: [
		{
			name: 'with a period waiting for approval',
			address: payAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => staffPayHolding(true),
			mustShow: ['Pay', 'Pay periods', '1 Nov 2026 to 30 Nov 2026', 'Waiting for approval', 'Accounts staff pay posts to'],
			mustOffer: ['1 Nov 2026 to 30 Nov 2026, paid 27 Nov 2026', 'Open the period', 'Save the accounts']
		},
		{
			name: 'with no period yet',
			address: payAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => staffPayHolding(false),
			mustShow: ['Pay', 'No pay period is open yet.'],
			mustOffer: ['Open the period'],
			rowsAreOnlyRead: 'The empty table only says no period is open; the next step is the form to open one beneath it.'
		}
	]
};

export const staffPayPeriodAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/staff/pay/[payPeriodId=uuid]',
	agreed:
		"One pay period: the latest filing of each person's figures with a way to approve it, every earlier filing, the payroll report it came from, and a form to file the figures again.",
	visits: [
		{
			name: 'with figures waiting for approval',
			address: `${payAddress}/${madeUpPayPeriodId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => staffPayHolding(true),
			mustShow: [
				'Version 1',
				'waiting for approval',
				'Priya Nair',
				'£2,329.06',
				'Payroll report',
				'File the figures',
				'Employer NI',
				'Tell people their payslips are ready',
				'In the books',
				'Nothing from this period is posted to the books yet.'
			],
			mustOffer: ['Approve these figures', 'Keep the report', 'File the figures'],
			rowsAreOnlyRead: 'Each filing is a record to be read; what can be done with it is the approval beneath it and the form to file again.'
		}
	]
};
