import type { SupabaseClient } from '@supabase/supabase-js';
import { noBillDetails, type BillDetails } from '$lib/data/books/suppliers/supplierRegister';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const billsTable = 'books_bills';

type BillRow = { expense_id: string; reference: string; due_on: string | null; file_url: string };

const fromBillRow = (row: BillRow): BillDetails => ({ reference: row.reference, dueOn: row.due_on, fileUrl: row.file_url });

/** The bill details of each cost asked about that has them, by its cost's id; none before 0341 has run. */
export async function findBills(supabase: SupabaseClient, organisationId: string, expenseIds: string[]): Promise<Map<string, BillDetails>> {
	const bills = new Map<string, BillDetails>();
	if (expenseIds.length === 0) return bills;
	const query = supabase.from(billsTable).select('expense_id, reference, due_on, file_url').eq('organisation_id', organisationId);
	const { data, error } = await query.in('expense_id', expenseIds);
	if (isSchemaNotYetMigrated(error)) return bills;
	if (error) throw error;
	(data as BillRow[]).forEach((row) => bills.set(row.expense_id, fromBillRow(row)));
	return bills;
}

/** The cost's bill details, or none kept yet. */
export function billOf(bills: Map<string, BillDetails>, expenseId: string): BillDetails {
	return bills.get(expenseId) ?? noBillDetails;
}

/** Keeps the bill details of one cost, in place of any kept before. */
export async function keepBill(supabase: SupabaseClient, organisationId: string, expenseId: string, bill: BillDetails): Promise<void> {
	const row = { expense_id: expenseId, organisation_id: organisationId, reference: bill.reference, due_on: bill.dueOn, file_url: bill.fileUrl, kept_at: new Date().toISOString() };
	const { error } = await supabase.from(billsTable).upsert(row, { onConflict: 'expense_id' });
	if (error) throw error;
}
