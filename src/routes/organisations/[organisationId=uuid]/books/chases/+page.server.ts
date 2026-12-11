import { findChasersWaiting } from '$lib/server/books/chasers/readChaserDrafts';
import { readChaseRegister } from '$lib/server/books/chases/readChases';
import { pressing } from '$lib/server/books/presses/booksPress';
import { chaserPresses } from '$lib/server/books/presses/chaserPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	const [register, chasers] = await Promise.all([readChaseRegister(locals.supabase, booksOrganisation.id), findChasersWaiting(locals.supabase, booksOrganisation.id)]);
	return { register, chasers };
};

export const actions = {
	sendChaser: pressing(chaserPresses.sendChaser),
	withdrawChaser: pressing(chaserPresses.withdrawChaser)
} satisfies Actions;
