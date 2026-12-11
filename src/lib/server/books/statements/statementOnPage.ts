import { error } from '@sveltejs/kit';
import { booksSupplierPathOf } from '$lib/data/books/page/booksPaths';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { readStatementReconciled, type StatementReconciled } from './statementReconciliation';

const httpNotFound = 404;

/** The statement set against the books, with the way back to its supplier, or not found when it is not that supplier's. */
export async function readStatementOnPage(
	locals: App.Locals,
	organisationId: string,
	params: { supplierId: string; statementId: string }
): Promise<StatementReconciled & { supplierHref: string }> {
	const reconciled = await readStatementReconciled(locals.supabase, organisationId, params.statementId).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpNotFound, 'No such statement is in these books.');
		throw failure;
	});
	const { statement } = reconciled;
	if (statement.supplierId !== params.supplierId) error(httpNotFound, 'No such statement is filed for this supplier.');
	return { ...reconciled, supplierHref: booksSupplierPathOf(organisationId, params.supplierId) };
}
