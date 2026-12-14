import { readCisStatementOnPage } from '$lib/server/books/cis/cisStatementOnPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, parent }) => {
	const { booksOrganisation } = await parent();
	return readCisStatementOnPage(locals, booksOrganisation, params);
};
