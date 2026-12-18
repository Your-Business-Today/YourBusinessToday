import { describe, expect, it } from 'vitest';
import { getTodo, getTodosOwnedBy } from './getTodos';
import { addTodo } from './saveTodo';
import type { SupabaseClient } from '@supabase/supabase-js';

const undefinedColumn = { code: '42703', message: 'column todos.organisation_id does not exist' };
const undefinedTable = { code: '42P01', message: 'relation "public.todos" does not exist' };
const ownTodoRow = {
	id: 'todo-1',
	owner_account_id: 'ruth',
	project_id: null,
	task_id: null,
	title: 'Renew the van insurance',
	status: 'to_do',
	created_by: 'ruth',
	created_at: '2026-12-01T08:00:00Z'
};

type Database = { hasCompanyColumn: boolean; hasTable?: boolean; asked: string[] };

function answerFor(database: Database, columns: string) {
	database.asked.push(columns);
	if (database.hasTable === false) return { data: null, error: undefinedTable };
	const isAskingForCompany = columns.includes('organisation_id');
	if (isAskingForCompany && !database.hasCompanyColumn) return { data: null, error: undefinedColumn };
	const company = database.hasCompanyColumn ? { organisation_id: 'org-1', organisations: { name: 'Lantern Press' } } : {};
	return { data: [{ ...ownTodoRow, ...company }], error: null };
}

function supabaseOver(database: Database): SupabaseClient {
	const query = (columns: string) => {
		const builder = {
			eq: () => builder,
			order: () => builder,
			single: () => ({ then: (resolve: (answer: unknown) => void) => resolve(firstOf(answerFor(database, columns))) }),
			maybeSingle: () => builder.single(),
			then: (resolve: (answer: unknown) => void) => resolve(answerFor(database, columns))
		};
		return builder;
	};
	const table = { select: query, insert: () => ({ select: query }) };
	return { from: () => table } as unknown as SupabaseClient;
}

function firstOf(answer: { data: unknown[] | null; error: unknown }) {
	return { data: answer.data?.[0] ?? null, error: answer.error };
}

describe('the company a to-do carries', () => {
	it('reads the company with the to-do', async () => {
		const [todo] = await getTodosOwnedBy(supabaseOver({ hasCompanyColumn: true, asked: [] }), 'ruth');
		expect(todo).toMatchObject({ organisationId: 'org-1', organisationName: 'Lantern Press' });
		expect((await getTodo(supabaseOver({ hasCompanyColumn: true, asked: [] }), 'todo-1'))?.organisationId).toBe('org-1');
	});

	it('fails on a missing column or table rather than read the to-dos as carrying none, or as none at all', async () => {
		await expect(getTodosOwnedBy(supabaseOver({ hasCompanyColumn: false, asked: [] }), 'ruth')).rejects.toBe(undefinedColumn);
		await expect(getTodosOwnedBy(supabaseOver({ hasCompanyColumn: true, hasTable: false, asked: [] }), 'ruth')).rejects.toBe(undefinedTable);
	});

	it('fails to save a to-do while the company column is missing', async () => {
		const place = { ownerAccountId: 'ruth', projectId: null, taskId: null };
		await expect(addTodo(supabaseOver({ hasCompanyColumn: false, asked: [] }), place, { title: 'Renew the van insurance' }, 'ruth')).rejects.toBe(undefinedColumn);
	});
});
