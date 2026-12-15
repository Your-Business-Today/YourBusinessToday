import { madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';
import { booksHolding, madeUpAccounts, madeUpChart } from './madeUpBooks';
import type { MadeUpData } from '../standIn/madeUpData';

const organisation_id = madeUpOrganisationId;
const lettingsId = '56565656-5656-4656-8656-000000000001';

/** The month the services register visits open on. */
export const madeUpServiceCostMonth = '2026-11';

const { tables: staffTables } = madeUpStaffMember;
const ownOrganisations = staffTables.organisations;

const lettings = {
	id: lettingsId,
	name: 'Harbour Lettings',
	client_id: null,
	created_at: '2026-01-05T09:00:00Z',
	is_vat_registered: false,
	vat_number: '',
	default_vat_rate: 'standard'
};

const vercelBill = {
	id: '51515151-5151-4151-8151-000000000011',
	organisation_id,
	expense_date: `${madeUpServiceCostMonth}-05`,
	supplier: 'Vercel Inc.',
	description: 'Pro plan, one month',
	amount: 20.98,
	expense_account_id: madeUpAccounts.software,
	cost_centre_id: null,
	paid_on: null,
	recorded_journal_id: null,
	payment_journal_id: null,
	paid_by_loan_account_id: null
};

const twilioBill = {
	id: '57575757-5757-4757-8757-000000000001',
	organisation_id,
	service_key: 'twilio',
	payer_organisation_id: lettingsId,
	billed_on: `${madeUpServiceCostMonth}-03`,
	amount: 41.2,
	source: 'jewel_property_serve_xero',
	bill_reference: 'TW-0042'
};

/** A service paid from the books, one paid by a sister company that should not pay it, and that company. */
export function booksWithServiceCosts(): MadeUpData {
	return booksHolding({
		tables: {
			...madeUpChart,
			organisations: [...ownOrganisations, lettings],
			books_expenses: [vercelBill],
			books_service_costs: [twilioBill],
			books_service_payers: [{ organisation_id, service_key: 'twilio', payer_organisation_id: organisation_id }]
		}
	});
}
