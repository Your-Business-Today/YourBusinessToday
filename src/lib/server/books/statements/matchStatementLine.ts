import type { SupabaseClient } from '@supabase/supabase-js';
import { statementRefusals } from '$lib/data/books/statements/statementRules';
import { validateRecordId } from '$lib/data/isUuid';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { keepLineMatch } from './keepStatement';
import { readStatementReconciled } from './statementReconciliation';

/** A match asked for: which statement and line, and the bill it is to (none to take a match off). */
export type LineMatchAsked = { organisationId: string; statementId: unknown; lineId: unknown; expenseId: string | null };

/** Matches a statement line to one of its supplier's bills, or takes its match off; a credit matched is allocated. */
export async function matchStatementLine(supabase: SupabaseClient, asked: LineMatchAsked): Promise<void> {
	const { organisationId, expenseId } = asked;
	const { statement, supplier } = await readStatementReconciled(supabase, organisationId, asked.statementId);
	const lineId = String(asked.lineId ?? '');
	refuseWhen(validateRecordId('lineId', lineId));
	const isOnStatement = statement.lines.some((line) => line.id === lineId);
	if (!isOnStatement) throw new BooksRefusal(`No line ${lineId} is on this statement; read_supplier_statement lists its lines.`);
	const isSuppliersBill = expenseId === null || supplier.bills.some((bill) => bill.expenseId === expenseId);
	refuseWhen(isSuppliersBill ? null : statementRefusals.billNotTheSuppliers);
	await keepLineMatch(supabase, organisationId, { lineId, expenseId });
}
