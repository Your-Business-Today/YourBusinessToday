import type { SupabaseClient } from '@supabase/supabase-js';
import { beyondTheCostRefusal, readAllocations, type AllocationInput } from '$lib/data/books/costMapping/costAllocationRules';
import type { CostMapping } from '$lib/data/books/costMapping/costMapping';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { findExpense } from '$lib/server/books/expenses';
import { keepAllocations } from './allocationRecords';
import { findInvoicesToMap } from './invoicesToMap';
import { readCostMapping } from './readCostMappings';

const invoiceNotMappable = 'invoiceId: each invoice is one of the organisation’s and not void; list_invoices lists them.';

/** A cost mapped: whose books, the cost, the shares as given and who mapped it. */
export type CostMapped = { organisationId: string; expenseId: unknown; allocations: unknown; accountId: string | null };

/** Maps a cost to the invoices it earned, every share replaced at once, never beyond the cost's amount; answers the cost as now mapped. */
export async function mapCost(supabase: SupabaseClient, mapped: CostMapped): Promise<CostMapping> {
	const read = readAllocations(mapped.allocations);
	refuseWhen(typeof read === 'string' ? read : null);
	const allocations = read as AllocationInput[];
	const { organisationId, accountId } = mapped;
	const [expense, invoices] = await Promise.all([findExpense(supabase, organisationId, mapped.expenseId), findInvoicesToMap(supabase, organisationId)]);
	refuseWhen(beyondTheCostRefusal(allocations, expense.amount));
	const isEveryInvoiceMappable = allocations.every((allocation) => invoices.has(allocation.invoiceId));
	if (!isEveryInvoiceMappable) throw new BooksRefusal(invoiceNotMappable);
	const name = accountId === null ? '' : await getDisplayNameOf(supabase, accountId);
	const isKept = await keepAllocations(supabase, organisationId, { expenseId: expense.id, allocations, mapper: { id: accountId, name } });
	if (!isKept) throw new BooksRefusal(`The cost ${expense.id} left the books while it was being mapped; list_expenses lists what is there.`);
	const { mapping } = await readCostMapping(supabase, organisationId, expense.id);
	return mapping;
}
