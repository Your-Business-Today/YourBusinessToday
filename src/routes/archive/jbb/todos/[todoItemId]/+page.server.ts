import { loadTodo } from '$lib/server/legacyArchives/jbb/todos/todoPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadTodo(locals.supabase, archive, params.todoItemId);
};
