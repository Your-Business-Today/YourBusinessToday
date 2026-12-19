import { readMyBoard } from '$lib/server/myBoard/readMyBoard';
import { requireUser } from '$lib/server/auth/requireUser';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const user = await requireUser(locals);
	return { lines: await readMyBoard(locals.supabase, user.id, new Date()) };
};
