import { companyHeldBy } from './companyTodoHolder';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A to-do row as a raiser writes it straight to the table. */
export type RaisedTodoRow = Record<string, unknown>;

const todosTable = 'todos';
const companyColumn = 'organisation_id';

/** The company column of a to-do on no project raised for an organisation: there only when its owner may hold that company. */
export async function companyColumnFor(ownerAccountId: string, organisationId: string): Promise<RaisedTodoRow> {
	const companyId = await companyHeldBy(ownerAccountId, organisationId);
	if (companyId === null) return {};
	return { [companyColumn]: companyId };
}

/** Writes to-dos raised for an organisation. */
export async function insertRaisedTodos(supabase: SupabaseClient, rows: RaisedTodoRow[]): Promise<{ error: unknown }> {
	const { error } = await supabase.from(todosTable).insert(rows);
	return { error };
}

