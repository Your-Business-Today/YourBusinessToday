import { error } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { customerStatementDownloadOf } from '$lib/server/books/agedDebts/customerStatementDownload';
import { readCustomerStatement } from '$lib/server/books/agedDebts/readCustomerStatement';
import type { RequestHandler } from './$types';

const httpNotFound = 404;

/** The customer's statement of account as a PDF, behind the same check as the Books page. */
export const GET: RequestHandler = async ({ locals, params }) => {
	const { organisation } = await requireOrganisationModule(locals, params.organisationId, 'books');
	const statement = await readCustomerStatement(locals.supabase, organisation.id, params.customerId).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpNotFound, 'These books hold no such customer.');
		throw failure;
	});
	return customerStatementDownloadOf(statement);
};
