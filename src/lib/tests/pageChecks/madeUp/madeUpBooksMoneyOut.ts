import { madeUpOrganisationId } from './madeUpStaffMember';
import { dateDaysAgo } from './madeUpFollowUps';
import { madeUpAccounts, madeUpCostCentreId } from './madeUpBooks';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

const organisation_id = madeUpOrganisationId;

export const madeUpExpenseId = '51515151-5151-4151-8151-000000000001';

const bankLine = (number: number, daysAgo: number, counterparty: string, amount: number, matched_journal_id: string | null): MadeUpRow => ({
	id: `52525252-5252-4252-8252-${String(number).padStart(12, '0')}`,
	organisation_id,
	bank_account_id: madeUpAccounts.bank,
	line_date: dateDaysAgo(daysAgo),
	counterparty,
	reference: `Statement line ${number}`,
	kind: '',
	amount,
	balance_after: null,
	matched_journal_id,
	matched_as: matched_journal_id === null ? null : 'invoice',
	position: number,
	created_at: `${dateDaysAgo(daysAgo)}T09:00:00+00:00`
});

/** A cost recorded and paid, a supplier, two statement lines (one matched, one not) and a rule for the rent. */
export const madeUpMoneyOut: MadeUpData['tables'] = {
	books_expenses: [
		{
			id: madeUpExpenseId,
			organisation_id,
			expense_date: dateDaysAgo(12),
			supplier: 'Quay Street Lettings',
			description: 'Office rent, one month',
			amount: 850,
			expense_account_id: madeUpAccounts.rent,
			cost_centre_id: madeUpCostCentreId,
			paid_on: null,
			recorded_journal_id: null,
			payment_journal_id: null,
			paid_by_loan_account_id: null
		}
	],
	books_suppliers: [
		{
			id: '53535353-5353-4353-8353-000000000001',
			organisation_id,
			name: 'Quay Street Lettings',
			supplier_group: 'overheads',
			email: 'lettings@example.test'
		}
	],
	books_bank_lines: [
		bankLine(1, 25, 'Elm Row Property Care', 1200, '54545454-5454-4454-8454-000000000001'),
		bankLine(2, 10, 'Quay Street Lettings', -850, null)
	],
	books_bank_rules: [
		{
			id: '55555555-5555-4555-8555-000000000001',
			organisation_id,
			counterparty: 'Quay Street Lettings',
			direction: 'out',
			matched_as: 'cost',
			account_id: madeUpAccounts.rent,
			description: 'Office rent',
			cost_centre_id: null
		}
	]
};
