import type { SupabaseClient } from '@supabase/supabase-js';
import type { StatementLineInput } from '$lib/data/books/statements/statementLines';
import { statementLinesTable, statementsTable } from './statementRecords';

/** A statement to keep: whose books, which supplier, as at which day, who filed it, and its lines with their matches. */
export type StatementToKeep = {
	organisationId: string;
	supplierId: string;
	statementOn: string;
	filedBy: string;
	filedByName: string;
	lines: StatementLineInput[];
	matches: (string | null)[];
};

/** Keeps the statement and its lines in order, and answers its id; a statement whose lines could not be kept is taken away. */
export async function keepStatement(supabase: SupabaseClient, kept: StatementToKeep): Promise<string> {
	const head = { organisation_id: kept.organisationId, supplier_id: kept.supplierId, statement_on: kept.statementOn, filed_by: kept.filedBy, filed_by_name: kept.filedByName };
	const { data, error } = await supabase.from(statementsTable).insert(head).select('id').single();
	if (error) throw error;
	const statementId = (data as { id: string }).id;
	const rows = kept.lines.map((line, position) => ({
		statement_id: statementId,
		organisation_id: kept.organisationId,
		line_on: line.lineOn,
		kind: line.kind,
		reference: line.reference,
		amount: line.amount,
		expense_id: kept.matches[position],
		position
	}));
	const { error: linesError } = await supabase.from(statementLinesTable).insert(rows);
	if (linesError === null) return statementId;
	await supabase.from(statementsTable).delete().eq('id', statementId);
	throw linesError;
}

/** Matches one line of a statement to a bill, or to none; answers whether the organisation's books hold that line. */
export async function keepLineMatch(supabase: SupabaseClient, organisationId: string, line: { lineId: string; expenseId: string | null }): Promise<boolean> {
	const query = supabase.from(statementLinesTable).update({ expense_id: line.expenseId }).eq('organisation_id', organisationId).eq('id', line.lineId);
	const { data, error } = await query.select('id');
	if (error) throw error;
	return (data as unknown[]).length > 0;
}
