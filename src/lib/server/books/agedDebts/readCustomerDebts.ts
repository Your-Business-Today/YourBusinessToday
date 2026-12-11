import type { SupabaseClient } from '@supabase/supabase-js';
import { emptyBands } from '$lib/data/books/agedDebts/ageBands';
import type { CustomerDebts } from '$lib/data/books/agedDebts/agedDebts';
import { validateRecordId } from '$lib/data/isUuid';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { findCustomer } from '$lib/server/books/customers';
import type { Customer } from '$lib/server/books/customerRecord';
import { readAgedDebts } from './readAgedDebts';

const owingNothing = (customerId: string, customerName: string): CustomerDebts => ({ customerId, customerName, invoices: [], bands: emptyBands(), total: 0 });

/** A customer in the books, and what it owes as at a day. */
export type CustomerOwing = { asAt: string; customer: Customer; debts: CustomerDebts };

/** One customer's unpaid invoices aged as at today, with the day they are aged at, or a refusal when the books hold no such customer. */
export async function readCustomerDebts(supabase: SupabaseClient, organisationId: string, customerId: unknown): Promise<CustomerOwing> {
	const id = String(customerId ?? '');
	refuseWhen(validateRecordId('customerId', id));
	const [customer, aged] = await Promise.all([findCustomer(supabase, organisationId, id), readAgedDebts(supabase, organisationId)]);
	if (customer === null) throw new BooksRefusal(`No customer ${id} is in this organisation's books; list_customers lists them.`);
	const debts = aged.customers.find((owing) => owing.customerId === id) ?? owingNothing(id, customer.name);
	return { asAt: aged.asAt, customer, debts };
}
