import type { SupabaseClient } from '@supabase/supabase-js';
import { validateIsoDate } from '$lib/data/books/isoDate';
import { autoMatchedBills } from '$lib/data/books/statements/autoMatch';
import { readStatementLines } from '$lib/data/books/statements/statementLines';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { readSupplierWithBills } from '$lib/server/books/suppliers/supplierBills';
import type { SupplierWithBills } from '$lib/data/books/suppliers/supplierRegister';
import { validateRecordId } from '$lib/data/isUuid';
import { keepStatement } from './keepStatement';

/** A statement filed: whose books, which supplier, as at which day, its lines as given, and who files it. */
export type StatementFiled = { organisationId: string; supplierId: unknown; statementOn: unknown; lines: unknown; accountId: string };

/** The supplier on the register with its bills, or a refusal naming where to find one. */
export async function supplierWithBillsOf(supabase: SupabaseClient, organisationId: string, supplierId: unknown): Promise<SupplierWithBills> {
	const id = String(supplierId ?? '');
	refuseWhen(validateRecordId('supplierId', id));
	const supplier = await readSupplierWithBills(supabase, organisationId, id);
	if (supplier === null) throw new BooksRefusal(`No supplier ${id} is on the register; list_suppliers lists them.`);
	return supplier;
}

/** Files a statement line by line, matching each invoice line to the supplier's bill by its reference or amount. */
export async function fileStatement(supabase: SupabaseClient, filed: StatementFiled): Promise<{ statementId: string; matchedCount: number }> {
	refuseWhen(validateIsoDate('statementOn', filed.statementOn));
	const lines = readStatementLines(filed.lines);
	refuseWhen(typeof lines === 'string' ? lines : null);
	const { organisationId, accountId } = filed;
	const supplier = await supplierWithBillsOf(supabase, organisationId, filed.supplierId);
	const given = lines as Exclude<typeof lines, string>;
	const matches = autoMatchedBills(given, supplier.bills);
	const filedByName = await getDisplayNameOf(supabase, accountId);
	const kept = { organisationId, supplierId: supplier.id, statementOn: filed.statementOn as string, filedBy: accountId, filedByName, lines: given, matches };
	const statementId = await keepStatement(supabase, kept);
	return { statementId, matchedCount: matches.filter((match) => match !== null).length };
}
