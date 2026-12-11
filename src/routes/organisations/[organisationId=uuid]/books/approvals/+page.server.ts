import { readRecordApprovers } from '$lib/server/books/approvers/readRecordApprovers';
import { approverPresses } from '$lib/server/books/presses/approverPresses';
import { pressing } from '$lib/server/books/presses/booksPress';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	return { approvers: await readRecordApprovers(locals.supabase, booksOrganisation.id) };
};

export const actions = { setApprover: pressing(approverPresses.setApprover) } satisfies Actions;
