import type { SupabaseClient } from '@supabase/supabase-js';
import type { CustomerDebts } from '$lib/data/books/agedDebts/agedDebts';
import { invoiceSettingDefaults } from '$lib/data/books/booksSettings';
import type { Chase, RegisteredChase } from '$lib/data/books/chases/chase';
import { chaseStandingsOf, customersDueToChase, type CustomerDueToChase, type InvoiceChaseStanding } from '$lib/data/books/chases/chaseStanding';
import { readAgedDebts } from '$lib/server/books/agedDebts/readAgedDebts';
import { readCustomerDebts } from '$lib/server/books/agedDebts/readCustomerDebts';
import { findBooksSettings } from '$lib/server/books/booksSettings';
import { findCustomers } from '$lib/server/books/customers';
import { findOpenHolds } from './chaseHoldRecords';
import { findChases } from './chaseRecords';

async function invoicePrefixOf(supabase: SupabaseClient, organisationId: string): Promise<string> {
	const settings = await findBooksSettings(supabase, organisationId);
	return settings?.invoicePrefix ?? invoiceSettingDefaults.invoicePrefix;
}

/** One customer's chasing: its unpaid invoices with where each stands, and every chase of it, latest first. */
export type CustomerChases = { asAt: string; debts: CustomerDebts; standings: InvoiceChaseStanding[]; chases: Chase[] };

export async function readCustomerChases(supabase: SupabaseClient, organisationId: string, customerId: unknown): Promise<CustomerChases> {
	const { asAt, debts } = await readCustomerDebts(supabase, organisationId, customerId);
	const invoicePrefix = await invoicePrefixOf(supabase, organisationId);
	const [chases, holds] = await Promise.all([findChases(supabase, organisationId, { customerId: debts.customerId, invoicePrefix }), findOpenHolds(supabase, organisationId)]);
	return { asAt, debts, standings: chaseStandingsOf(debts, chases, holds, asAt), chases };
}

/** The whole register: who is due to chase today, and every chase of every customer, latest first. */
export type ChaseRegister = { asAt: string; due: CustomerDueToChase[]; chases: RegisteredChase[] };

export async function readChaseRegister(supabase: SupabaseClient, organisationId: string): Promise<ChaseRegister> {
	const invoicePrefix = await invoicePrefixOf(supabase, organisationId);
	const [aged, chases, holds, customers] = await Promise.all([
		readAgedDebts(supabase, organisationId),
		findChases(supabase, organisationId, { customerId: null, invoicePrefix }),
		findOpenHolds(supabase, organisationId),
		findCustomers(supabase, organisationId)
	]);
	const names = new Map(customers.map((customer) => [customer.id, customer.name]));
	const registered = chases.map((chase) => ({ ...chase, customerName: names.get(chase.customerId) ?? 'Unnamed customer' }));
	return { asAt: aged.asAt, due: customersDueToChase(aged.customers, chases, holds, aged.asAt), chases: registered };
}
