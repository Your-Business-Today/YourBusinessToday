import { addTodo, type TodoPlace } from './saveTodo';
import { companyHeldBy } from './companyTodoHolder';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { TodoChanges } from '$lib/data/validateTodo';
import type { Todo } from './todoRecord';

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

/**
 * Writes to-dos raised for an organisation, and writes them again without their company while migration 0329
 * has not run: a to-do raised without its company is better than one not raised at all.
 */
export async function insertRaisedTodos(supabase: SupabaseClient, rows: RaisedTodoRow[]): Promise<{ error: unknown }> {
	const { error } = await supabase.from(todosTable).insert(rows);
	const isCarryingCompany = rows.some((row) => companyColumn in row);
	if (!isCarryingCompany || !isSchemaNotYetMigrated(error)) return { error };
	const withoutCompany = await supabase.from(todosTable).insert(rows.map(withoutCompanyColumn));
	return { error: withoutCompany.error };
}

/** Adds a to-do raised for an organisation through addTodo, without its company while migration 0329 has not run. */
export async function addRaisedTodo(
	supabase: SupabaseClient,
	place: TodoPlace,
	changes: TodoChanges & { title: string },
	createdBy: string
): Promise<Todo> {
	try {
		return await addTodo(supabase, place, changes, createdBy);
	} catch (failure) {
		const isCarryingCompany = (place.organisationId ?? null) !== null;
		if (!isCarryingCompany || !isSchemaNotYetMigrated(failure)) throw failure;
		return addTodo(supabase, { ...place, organisationId: null }, changes, createdBy);
	}
}

function withoutCompanyColumn(row: RaisedTodoRow): RaisedTodoRow {
	return Object.fromEntries(Object.entries(row).filter(([column]) => column !== companyColumn));
}
