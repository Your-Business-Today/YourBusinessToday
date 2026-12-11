import type { SupabaseClient } from '@supabase/supabase-js';
import type { StatementLineKind } from '$lib/data/books/statements/statementRules';
import type { StatementLine, StatementSummary, SupplierStatement } from '$lib/data/books/statements/supplierStatement';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const statementsTable = 'books_supplier_statements';
export const statementLinesTable = 'books_supplier_statement_lines';

type StatementRow = { id: string; supplier_id: string; statement_on: string; filed_by_name: string; filed_at: string };
type LineRow = { id: string; statement_id: string; line_on: string; kind: StatementLineKind; reference: string; amount: number | string; expense_id: string | null };

const statementColumns = 'id, supplier_id, statement_on, filed_by_name, filed_at';
const lineColumns = 'id, statement_id, line_on, kind, reference, amount, expense_id';

const headOf = (row: StatementRow) => ({ id: row.id, supplierId: row.supplier_id, statementOn: row.statement_on, filedByName: row.filed_by_name, filedAt: row.filed_at });
const lineOf = (row: LineRow): StatementLine => ({ id: row.id, lineOn: row.line_on, kind: row.kind, reference: row.reference, amount: Number(row.amount), expenseId: row.expense_id });

async function readLines(supabase: SupabaseClient, statementIds: string[]): Promise<LineRow[]> {
	if (statementIds.length === 0) return [];
	const { data, error } = await supabase.from(statementLinesTable).select(lineColumns).in('statement_id', statementIds).order('position');
	if (error) throw error;
	return data as LineRow[];
}

async function readStatementRows(supabase: SupabaseClient, organisationId: string, supplierId: string): Promise<StatementRow[]> {
	const query = supabase.from(statementsTable).select(statementColumns).eq('organisation_id', organisationId).eq('supplier_id', supplierId);
	const { data, error } = await query.order('statement_on', { ascending: false }).order('filed_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data as StatementRow[];
}

/** A supplier's statements, the latest first, each with how many lines it holds; none before 0345 has run. */
export async function findStatements(supabase: SupabaseClient, organisationId: string, supplierId: string): Promise<StatementSummary[]> {
	const rows = await readStatementRows(supabase, organisationId, supplierId);
	const lines = await readLines(supabase, rows.map((row) => row.id));
	return rows.map((row) => ({ ...headOf(row), lineCount: lines.filter((line) => line.statement_id === row.id).length }));
}

/** One statement with its lines in order, or null when the organisation's books hold none of that id. */
export async function findStatement(supabase: SupabaseClient, organisationId: string, statementId: string): Promise<SupplierStatement | null> {
	const { data, error } = await supabase.from(statementsTable).select(statementColumns).eq('organisation_id', organisationId).eq('id', statementId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	if (data === null) return null;
	const lines = await readLines(supabase, [statementId]);
	return { ...headOf(data as StatementRow), lines: lines.map(lineOf) };
}
