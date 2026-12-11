import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChaseInput } from '$lib/data/books/chases/chase';
import { readChaseInput } from '$lib/data/books/chases/chaseInput';
import { chaseRefusals } from '$lib/data/books/chases/chaseRules';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { readCustomerDebts } from '$lib/server/books/agedDebts/readCustomerDebts';
import { keepChase } from './keepChase';

/** A chase recorded: whose books, the fields as given and who recorded it. */
export type ChaseRecorded = { organisationId: string; fields: Record<string, unknown>; accountId: string };

/** Records a chase of a customer against the unpaid invoices it covers, refusing any invoice the customer does not still owe. */
export async function recordChase(supabase: SupabaseClient, recorded: ChaseRecorded): Promise<{ chaseId: string; customerName: string }> {
	const read = readChaseInput(recorded.fields);
	refuseWhen(typeof read === 'string' ? read : null);
	const chase = read as ChaseInput;
	const { organisationId, accountId } = recorded;
	const { debts } = await readCustomerDebts(supabase, organisationId, chase.customerId);
	const owedIds = new Set(debts.invoices.map((invoice) => invoice.invoiceId));
	const isEveryInvoiceOwed = chase.invoiceIds.every((invoiceId) => owedIds.has(invoiceId));
	if (!isEveryInvoiceOwed) throw new BooksRefusal(chaseRefusals.invoiceNotOwed);
	const chasedByName = await getDisplayNameOf(supabase, accountId);
	const chaseId = await keepChase(supabase, { organisationId, chase, chasedBy: accountId, chasedByName });
	return { chaseId, customerName: debts.customerName };
}
