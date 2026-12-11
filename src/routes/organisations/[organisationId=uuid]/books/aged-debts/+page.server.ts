import { readAgedDebts } from '$lib/server/books/agedDebts/readAgedDebts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	return { aged: await readAgedDebts(locals.supabase, booksOrganisation.id) };
};
