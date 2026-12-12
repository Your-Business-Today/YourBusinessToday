import { madeUpViewer } from '../standIn/madeUpViewer';
import { booksInUse } from './madeUpBooksWorld';
import { madeUpCustomerIds } from './madeUpBooksMoneyIn';
import { madeUpTogether } from '../standIn/madeUpData';
import type { MadeUpData } from '../standIn/madeUpData';

export const madeUpClientId = '64646464-6464-4464-8464-000000000001';

const clientContact = {
	id: '64646464-6464-4464-8464-000000000002',
	client_id: madeUpClientId,
	person_id: '64646464-6464-4464-8464-000000000003',
	account_id: madeUpViewer.id,
	role: 'Office manager',
	officer_role: '',
	appointed_on: null,
	affiliation_source: 'staff',
	is_primary: true,
	is_portal_administrator: true,
	invited_at: null,
	created_at: '2026-01-05T09:00:00Z',
	people: { name: 'Hannah Whitlock', email: madeUpViewer.email, phone: '' }
};

/** The books in use, with Elm Row Property Care a client whose contact signs in to the portal to read what it is billed. */
export function portalBillingHolding(): MadeUpData {
	const books = booksInUse();
	const { tables } = books;
	const customers = (tables.books_customers ?? []).map((customer) =>
		customer.id === madeUpCustomerIds.elmRow ? { ...customer, client_id: madeUpClientId } : customer
	);
	return madeUpTogether(books, {
		tables: { client_contacts: [clientContact], clients: [{ id: madeUpClientId, name: 'Elm Row Property Care' }], books_customers: customers }
	});
}
