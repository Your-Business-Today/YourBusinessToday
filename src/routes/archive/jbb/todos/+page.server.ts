import { loadCompanyTodos } from '$lib/server/legacyArchives/jbb/todos/todoListPages';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const list = archive === null ? null : await loadCompanyTodos(locals.supabase, archive, url);
	return { list };
};
