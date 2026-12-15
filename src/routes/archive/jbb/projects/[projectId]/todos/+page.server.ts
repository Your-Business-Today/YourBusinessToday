import { loadProjectTodos } from '$lib/server/legacyArchives/jbb/todos/todoListPages';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params, url }) => {
	const { archive } = await parent();
	return loadProjectTodos(locals.supabase, archive, params.projectId, url);
};
