import { readChaseRegister } from '$lib/server/books/chases/readChases';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	return { register: await readChaseRegister(locals.supabase, booksOrganisation.id) };
};
