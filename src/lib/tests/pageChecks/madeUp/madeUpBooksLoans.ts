import { madeUpOrganisationId } from './madeUpStaffMember';
import { madeUpAccounts } from './madeUpBooks';
import type { MadeUpData } from '../standIn/madeUpData';

const organisation_id = madeUpOrganisationId;

export const madeUpLoanAccountId = '56565656-5656-4656-8656-000000000001';
const budgetId = '57575757-5757-4757-8757-000000000001';
const budgetLineId = '58585858-5858-4858-8858-000000000001';

/** A director's loan with a budget of one line, a draw against it and one spend; and a monthly cost on the forecast. */
export const madeUpLoansAndForecast: MadeUpData['tables'] = {
	books_loan_accounts: [
		{
			id: madeUpLoanAccountId,
			organisation_id,
			ledger_account_id: madeUpAccounts.directorsLoan,
			person_name: 'Sam Carter',
			relationship: 'director',
			is_closed: false
		}
	],
	books_loan_budgets: [
		{
			id: budgetId,
			organisation_id,
			loan_account_id: madeUpLoanAccountId,
			title: 'Portal build',
			loan_amount: 6000,
			repaid_to: 'Sam Carter',
			monthly_repayment: 500,
			first_repayment_month: '2027-03-01',
			repayment_months: 12,
			notes: ''
		}
	],
	books_loan_budget_lines: [
		{
			id: budgetLineId,
			organisation_id,
			budget_id: budgetId,
			purpose: 'Design work',
			amount: 2500,
			expected_return: 'A portal clients can sign in to',
			approved_by_name: 'Sam Carter',
			approved_at: '2026-10-02T10:00:00+00:00'
		}
	],
	books_loan_draws: [
		{
			id: '59595959-5959-4959-8959-000000000001',
			organisation_id,
			budget_id: budgetId,
			month: '2026-11-01',
			amount: 2500
		}
	],
	books_loan_spends: [
		{
			id: '60606060-6060-4060-8060-000000000001',
			organisation_id,
			line_id: budgetLineId,
			spent_on: '2026-11-14',
			amount: 900,
			description: 'First design round',
			expense_id: null
		}
	],
	books_cashflow_items: [
		{
			id: '61616161-6161-4161-8161-000000000001',
			organisation_id,
			title: 'Office rent',
			direction: 'out',
			amount: 850,
			repeats: 'monthly',
			first_month: '2026-12-01',
			last_month: null,
			notes: '',
			cashflow_group: 'overheads',
			day_of_month: 1,
			cost_centre_id: null,
			is_proposed: false
		}
	]
};
