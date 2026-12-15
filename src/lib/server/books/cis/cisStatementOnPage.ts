import { error } from '@sveltejs/kit';
import type { CisStatement } from '$lib/data/books/cis/cisStatement';
import { booksSupplierPathOf } from '$lib/data/books/page/booksPaths';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { readCisStatement } from './cisStatements';

const httpNotFound = 404;

/** A subcontractor's statement for a tax month, with the way back to it, or not found when the month or supplier is not one. */
export async function readCisStatementOnPage(
	locals: App.Locals,
	organisation: { id: string; name: string },
	params: { supplierId: string; taxMonth: string }
): Promise<{ statement: CisStatement; supplierHref: string }> {
	const asked = { organisationId: organisation.id, contractorName: organisation.name, ...params };
	const statement = await readCisStatement(locals.supabase, asked).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpNotFound, 'No such statement is in these books.');
		throw failure;
	});
	return { statement, supplierHref: booksSupplierPathOf(organisation.id, params.supplierId) };
}
