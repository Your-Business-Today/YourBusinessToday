import type { SupabaseClient } from '@supabase/supabase-js';
import type { AllocationInput } from '$lib/data/books/costMapping/costAllocationRules';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const costAllocationsTable = 'books_cost_allocations';
const mapCostStep = 'books_map_cost';

/** One share of a cost as kept: the cost, the invoice and the amount. */
export type KeptAllocation = { expenseId: string; invoiceId: string; amount: number };

type AllocationRow = { expense_id: string; invoice_id: string; amount: number | string };

/** Every share kept in the organisation's books, of one cost, of one invoice, or all of them; none before 0351 has run. */
export async function findAllocations(supabase: SupabaseClient, organisationId: string, of: { expenseId?: string; invoiceId?: string } = {}): Promise<KeptAllocation[]> {
	let query = supabase.from(costAllocationsTable).select('expense_id, invoice_id, amount').eq('organisation_id', organisationId);
	if (of.expenseId !== undefined) query = query.eq('expense_id', of.expenseId);
	if (of.invoiceId !== undefined) query = query.eq('invoice_id', of.invoiceId);
	const { data, error } = await query;
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data as AllocationRow[]).map((row) => ({ expenseId: row.expense_id, invoiceId: row.invoice_id, amount: Number(row.amount) }));
}

/** Sets every share of the cost in one step, the old ones replaced; answers whether the cost was still in the books. */
export async function keepAllocations(supabase: SupabaseClient, organisationId: string, mapped: { expenseId: string; allocations: AllocationInput[]; mapper: { id: string | null; name: string } }): Promise<boolean> {
	const { expenseId, allocations, mapper } = mapped;
	const newAllocations = allocations.map((allocation) => ({ invoice_id: allocation.invoiceId, amount: allocation.amount }));
	const inputs = { target_organisation_id: organisationId, target_expense_id: expenseId, new_allocations: newAllocations, mapper: mapper.id, mapper_name: mapper.name };
	const { data, error } = await supabase.rpc(mapCostStep, inputs);
	if (error !== null) throw error;
	return data === true;
}
