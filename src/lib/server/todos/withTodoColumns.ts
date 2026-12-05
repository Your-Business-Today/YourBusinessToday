import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { todoColumns, todoColumnsBeforeCompany } from './todoRecord';

/** What one read or write of to-dos answers. */
export type TodoAnswer = { data: unknown; error: unknown };

/**
 * Runs a to-do query with the company a to-do carries, and again without it while migration 0329
 * has not run, so every to-do reads as carrying no company of its own until it has. A query that
 * fails on the company columns changed nothing, so asking again never writes twice.
 */
export async function withTodoColumns(query: (columns: string) => PromiseLike<TodoAnswer>): Promise<TodoAnswer> {
	const withCompany = await query(todoColumns);
	if (!isSchemaNotYetMigrated(withCompany.error)) return withCompany;
	return query(todoColumnsBeforeCompany);
}
