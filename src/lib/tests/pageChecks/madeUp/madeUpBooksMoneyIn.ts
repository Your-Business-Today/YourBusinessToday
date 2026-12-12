import { madeUpOrganisationId } from './madeUpStaffMember';
import { dateDaysAgo } from './madeUpFollowUps';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

const organisation_id = madeUpOrganisationId;

export const madeUpCustomerIds = {
	elmRow: '46464646-4646-4646-8646-000000000001',
	gableEnd: '46464646-4646-4646-8646-000000000002'
};

export const madeUpInvoiceIds = {
	paid: '47474747-4747-4747-8747-000000000001',
	owed: '47474747-4747-4747-8747-000000000002',
	draft: '47474747-4747-4747-8747-000000000003'
};

const invoice = (id: string, customer_id: string, invoice_number: number, status: string, issuedDaysAgo: number): MadeUpRow => ({
	id,
	organisation_id,
	customer_id,
	invoice_number,
	status,
	issue_date: dateDaysAgo(issuedDaysAgo),
	due_date: dateDaysAgo(issuedDaysAgo - 30),
	reference: 'Monthly support',
	notes: ''
});

const line = (number: number, invoice_id: string, quantity: number, unit_price: number, status: string, vat_percent = 0): MadeUpRow => ({
	id: `48484848-4848-4848-8848-${String(number).padStart(12, '0')}`,
	organisation_id,
	invoice_id,
	description: 'Portal support, one month',
	quantity,
	unit_price,
	vat_rate: vat_percent === 0 ? 'none' : 'standard',
	vat_percent,
	account_id: null,
	cost_centre_id: null,
	position: number,
	books_invoices: { status }
});

/** Two customers, one invoice paid, one owed and one still a draft. */
export const madeUpMoneyIn: MadeUpData['tables'] = {
	books_customers: [
		{
			id: madeUpCustomerIds.elmRow,
			organisation_id,
			name: 'Elm Row Property Care',
			contact_name: 'Hannah Whitlock',
			email: 'hannah@example.test',
			address: '12 Elm Row, Bath BA1 2AB',
			is_archived: false,
			client_id: null,
			billed_organisation_id: null
		},
		{
			id: madeUpCustomerIds.gableEnd,
			organisation_id,
			name: 'Gable End Roofing',
			contact_name: 'Tom Price',
			email: 'tom@example.test',
			address: '',
			is_archived: false,
			client_id: null,
			billed_organisation_id: null
		}
	],
	books_invoices: [
		invoice(madeUpInvoiceIds.draft, madeUpCustomerIds.gableEnd, 3, 'draft', 1),
		invoice(madeUpInvoiceIds.owed, madeUpCustomerIds.elmRow, 2, 'issued', 20),
		invoice(madeUpInvoiceIds.paid, madeUpCustomerIds.elmRow, 1, 'issued', 50)
	],
	books_invoice_lines: [
		line(1, madeUpInvoiceIds.paid, 1, 1200, 'issued'),
		line(2, madeUpInvoiceIds.owed, 1, 1000, 'issued', 20),
		line(3, madeUpInvoiceIds.draft, 2, 450, 'draft')
	],
	books_invoice_payments: [
		{
			id: '49494949-4949-4949-8949-000000000001',
			organisation_id,
			invoice_id: madeUpInvoiceIds.paid,
			amount: 1200,
			paid_on: dateDaysAgo(25),
			books_invoices: { status: 'issued' }
		}
	]
};
