import type { SupabaseClient } from '@supabase/supabase-js';
import { reconcile, type Reconciliation } from '$lib/data/books/statements/reconciliation';
import type { SupplierStatement } from '$lib/data/books/statements/supplierStatement';
import type { SupplierWithBills } from '$lib/data/books/suppliers/supplierRegister';
import { validateRecordId } from '$lib/data/isUuid';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { findStatement } from './statementRecords';
import { supplierWithBillsOf } from './fileStatement';

/** A statement with its supplier and their bills, and where the two disagree. */
export type StatementReconciled = { statement: SupplierStatement; supplier: SupplierWithBills; reconciliation: Reconciliation };

/** The statement of that id, or a refusal naming where to find one. */
export async function statementOf(supabase: SupabaseClient, organisationId: string, statementId: unknown): Promise<SupplierStatement> {
	const id = String(statementId ?? '');
	refuseWhen(validateRecordId('statementId', id));
	const statement = await findStatement(supabase, organisationId, id);
	if (statement === null) throw new BooksRefusal(`No supplier statement ${id} is in this organisation's books; list_supplier_statements lists them.`);
	return statement;
}

/** The statement set against its supplier's bills as the books hold them now. */
export async function readStatementReconciled(supabase: SupabaseClient, organisationId: string, statementId: unknown): Promise<StatementReconciled> {
	const statement = await statementOf(supabase, organisationId, statementId);
	const supplier = await supplierWithBillsOf(supabase, organisationId, statement.supplierId);
	return { statement, supplier, reconciliation: reconcile(statement, supplier.bills) };
}
