import { madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

export const madeUpBooksAddress = `/organisations/${madeUpOrganisationId}/books`;

const organisation_id = madeUpOrganisationId;

/** The made-up chart's accounts by what they are for, each id one a row elsewhere can point at. */
export const madeUpAccounts = {
	bank: '44444444-4444-4444-8444-000000000001',
	sales: '44444444-4444-4444-8444-000000000002',
	rent: '44444444-4444-4444-8444-000000000003',
	software: '44444444-4444-4444-8444-000000000004',
	directorsLoan: '44444444-4444-4444-8444-000000000005',
	oldTravel: '44444444-4444-4444-8444-000000000006'
};

export const madeUpCostCentreId = '45454545-4545-4545-8545-000000000001';

const ledgerAccount = (id: string, code: string, name: string, account_type: string, is_archived = false): MadeUpRow => ({
	id,
	organisation_id,
	code,
	name,
	account_type,
	is_system: code === '1200',
	is_archived
});

/** The chart of accounts, the cost centres and the settings every page of the books reads. */
export const madeUpChart: MadeUpData['tables'] = {
	books_ledger_accounts: [
		ledgerAccount(madeUpAccounts.bank, '1200', 'Bank', 'asset'),
		ledgerAccount(madeUpAccounts.directorsLoan, '2300', "Director's loan, Sam Carter", 'liability'),
		ledgerAccount(madeUpAccounts.sales, '4000', 'Sales', 'income'),
		ledgerAccount(madeUpAccounts.rent, '7100', 'Rent', 'expense'),
		ledgerAccount(madeUpAccounts.software, '7500', 'Software', 'expense'),
		ledgerAccount(madeUpAccounts.oldTravel, '7600', 'Travel', 'expense', true)
	],
	books_cost_centres: [
		{
			id: madeUpCostCentreId,
			organisation_id,
			name: 'Harbour Lane Portal',
			is_archived: false,
			project_id: null
		},
		{
			id: '45454545-4545-4545-8545-000000000002',
			organisation_id,
			name: 'Old office',
			is_archived: true,
			project_id: null
		}
	],
	books_settings: [
		{
			organisation_id,
			company_name: 'Harbour Lane Consulting Ltd',
			company_address: '4 Quay Street, Bristol BS1 4DB',
			company_email: 'accounts@example.test',
			payment_instructions: 'Pay by bank transfer, quoting the invoice number.',
			bank_account_name: 'Harbour Lane Consulting Ltd',
			bank_account_number: '12345678',
			bank_sort_code: '12-34-56',
			payment_terms_days: 30,
			financial_year_start_month: 4,
			first_period_start: null,
			first_period_end: null,
			invoice_prefix: 'HLC-',
			next_invoice_number: 4
		}
	]
};

const booksSwitchedOn = {
	organisation_modules: [{ organisation_id, module: 'books', is_on: true }]
};

/** What a page of the made-up organisation's books reads: the staff member with Accounts switched on, and the given tables. */
export function booksHolding(...worlds: Partial<MadeUpData>[]): MadeUpData {
	return madeUpTogether(madeUpStaffMember, { tables: booksSwitchedOn }, ...worlds);
}
