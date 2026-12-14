import { madeUpOrganisationId } from './madeUpStaffMember';
import { dateDaysAgo } from './madeUpFollowUps';
import { madeUpAccounts } from './madeUpBooks';
import { taxMonthOf } from '$lib/data/books/cis/taxMonths';
import type { MadeUpData } from '../standIn/madeUpData';

const organisation_id = madeUpOrganisationId;

export const madeUpSubcontractorId = '53535353-5353-4353-8353-000000000002';
export const madeUpPaidBrickworkId = '51515151-5151-4151-8151-000000000002';
export const madeUpUnpaidBrickworkId = '51515151-5151-4151-8151-000000000003';

const brickworkBill = (id: string, daysAgo: number, description: string, paid_on: string | null) => ({
	id,
	organisation_id,
	expense_date: dateDaysAgo(daysAgo),
	supplier: 'Harbour Brickwork',
	description,
	amount: 1000,
	expense_account_id: madeUpAccounts.rent,
	cost_centre_id: null,
	paid_on,
	recorded_journal_id: null,
	payment_journal_id: null,
	paid_by_loan_account_id: null
});

/** The day the paid bill was paid, and the tax month the statement and return visits open. */
export const madeUpBrickworkPaidOn = dateDaysAgo(25);
export const madeUpBrickworkTaxMonth = taxMonthOf(madeUpBrickworkPaidOn);

/** A subcontractor on the supplier register, verified with HMRC as paid net of 20%, with a bill paid after CIS and one not yet paid. */
export const madeUpCisSubcontractors: MadeUpData['tables'] = {
	books_suppliers: [
		{ id: madeUpSubcontractorId, organisation_id, name: 'Harbour Brickwork', supplier_group: 'subcontractors', email: 'hb@example.test' }
	],
	books_expenses: [
		brickworkBill(madeUpPaidBrickworkId, 30, 'Garden wall', madeUpBrickworkPaidOn),
		brickworkBill(madeUpUnpaidBrickworkId, 5, 'Side return', null)
	],
	books_cis_deductions: [
		{
			expense_id: madeUpPaidBrickworkId,
			organisation_id,
			supplier_id: madeUpSubcontractorId,
			labour: 800,
			materials: 200,
			deduction_status: 'net',
			deduction_rate: 0.2,
			deduction: 160
		}
	],
	books_cis_subcontractors: [
		{
			supplier_id: madeUpSubcontractorId,
			organisation_id,
			unique_taxpayer_reference: '1234567890',
			verification_number: 'V1234567890',
			deduction_status: 'net',
			verified_on: dateDaysAgo(40),
			kept_at: `${dateDaysAgo(40)}T09:00:00+00:00`
		}
	]
};
