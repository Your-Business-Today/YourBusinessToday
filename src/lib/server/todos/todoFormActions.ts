import { fail } from '@sveltejs/kit';
import { requireUser } from '$lib/server/auth/requireUser';
import { validateRecordId } from '$lib/data/isUuid';
import { validateTodoChanges } from '$lib/data/validateTodo';
import { deleteTodo, updateTodo } from './saveTodo';
import { chooseTodoCompany, type TodoCompanyChange } from './todoCompany';
import { companyFieldName } from '$lib/server/mcp/companyScopeAccess';
import { getTodo } from './getTodos';
import { todoDeletionRefused } from './todoDeletion';
import type { RequestEvent } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';

const todoNotFound = 'That to-do is not one you can change.';

/** The site's to-do form: change a to-do, take one, or delete one. Row-level security guards whose. */
export const todoFormActions = {
	updateTodo: async ({ locals, request }: RequestEvent) => {
		const user = await requireUser(locals);
		const { todoId, takeIt, ...fields } = Object.fromEntries(await request.formData());
		const idRefusal = validateRecordId('to-do', String(todoId ?? ''));
		if (idRefusal !== null) return fail(400, { message: idRefusal });
		const changes = validateTodoChanges(fields);
		if (typeof changes === 'string') return fail(400, { message: changes });
		const company = await companyChange(locals.supabase, String(todoId), fields);
		if (typeof company === 'string') return fail(400, { message: company });
		const owner = takeIt === undefined ? {} : { ownerAccountId: user.id };
		await updateTodo(locals.supabase, String(todoId), { ...changes, ...owner, ...company });
		return {};
	},
	deleteTodo: async ({ locals, request }: RequestEvent) => {
		await requireUser(locals);
		const todoId = String((await request.formData()).get('todoId') ?? '');
		const idRefusal = validateRecordId('to-do', todoId);
		if (idRefusal !== null) return fail(400, { message: idRefusal });
		const isDeleted = await deleteTodo(locals.supabase, todoId);
		if (!isDeleted) return fail(403, { message: todoDeletionRefused });
		return {};
	}
};

/** The company the form asks for, checked against the to-do as it stands, as update_todo checks it. */
async function companyChange(supabase: SupabaseClient, todoId: string, fields: Record<string, unknown>): Promise<TodoCompanyChange | string> {
	const isGiven = companyFieldName in fields;
	if (!isGiven) return {};
	const todo = await getTodo(supabase, todoId);
	if (todo === null) return todoNotFound;
	return chooseTodoCompany(supabase, todo, fields);
}
