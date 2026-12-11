import { readStatementOnPage } from '$lib/server/books/statements/statementOnPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { statementPresses } from '$lib/server/books/presses/statementPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, parent }) => {
	const { booksOrganisation } = await parent();
	return readStatementOnPage(locals, booksOrganisation.id, params);
};

export const actions = { matchLine: pressing(statementPresses.matchLine) } satisfies Actions;
