import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChaserBrief } from '$lib/data/books/chasers/chaserBrief';
import { customerStatementAddressOf } from '$lib/data/books/page/agedDebtPaths';
import { readCustomerStatement } from '$lib/server/books/agedDebts/readCustomerStatement';
import { readCustomerChases } from '$lib/server/books/chases/readChases';

/** What a person's Claude is handed to write one customer's chaser, or a refusal when the books hold no such customer. */
export async function readChaserBrief(supabase: SupabaseClient, organisationId: string, customerId: unknown): Promise<ChaserBrief> {
	const [chasing, statement] = await Promise.all([readCustomerChases(supabase, organisationId, customerId), readCustomerStatement(supabase, organisationId, customerId)]);
	const { asAt, customer, debts, standings, chases } = chasing;
	const { seller, howToPay } = statement;
	const people = { sellerName: seller.name, customerName: debts.customerName, contactName: customer.contactName, sendTo: customer.email };
	return { asAt, customerId: debts.customerId, ...people, standings, chases, howToPay, statementAddress: customerStatementAddressOf(organisationId, debts.customerId) };
}
