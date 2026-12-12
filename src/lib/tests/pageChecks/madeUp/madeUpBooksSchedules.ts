import { madeUpOrganisationId } from './madeUpStaffMember';
import { dateDaysAgo } from './madeUpFollowUps';
import { madeUpCustomerIds } from './madeUpBooksMoneyIn';
import type { MadeUpData } from '../standIn/madeUpData';

const organisation_id = madeUpOrganisationId;

export const madeUpSnapshotId = '62626262-6262-4262-8262-000000000001';

const noGroup = { receipts: 0, suppliers: 0, subcontractors: 0, labour: 0, staff: 0, overheads: 0 };

/** A schedule that bills each month, and the forecast as it stood when last week's snapshot was taken. */
export const madeUpSchedulesAndSnapshots: MadeUpData['tables'] = {
	books_invoice_sendings: [],
	books_billing_schedules: [
		{
			id: '50505050-5050-4050-8050-000000000001',
			organisation_id,
			customer_id: madeUpCustomerIds.elmRow,
			title: 'Monthly support',
			frequency: 'monthly',
			next_invoice_date: dateDaysAgo(-10),
			covers: 'in_advance',
			payment_terms_days: 30,
			sends_by_itself: false,
			notes: '',
			is_paused: false,
			ends_on: null
		}
	],
	books_cashflow_snapshots: [
		{
			id: madeUpSnapshotId,
			organisation_id,
			week_of: dateDaysAgo(7),
			taken_on: dateDaysAgo(7),
			opening_balance: 2000,
			weeks: [
				{ weekOf: dateDaysAgo(7), groups: { ...noGroup, overheads: 850 }, moneyIn: 0, moneyOut: 850, net: -850, closingBalance: 1150, proposed: 0 },
				{ weekOf: dateDaysAgo(0), groups: { ...noGroup, receipts: 1200 }, moneyIn: 1200, moneyOut: 0, net: 1200, closingBalance: 2350, proposed: 0 }
			]
		}
	]
};
