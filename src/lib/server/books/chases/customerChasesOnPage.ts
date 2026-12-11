import { error } from '@sveltejs/kit';
import { booksAgedDebtsPathOf } from '$lib/data/books/page/agedDebtPaths';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { readCustomerChases, type CustomerChases } from './readChases';

const httpNotFound = 404;

/** One customer's chasing, with the way back to the aged debts, or not found when the books hold no such customer. */
export async function readCustomerChasesOnPage(locals: App.Locals, organisationId: string, customerId: string): Promise<CustomerChases & { agedDebtsHref: string }> {
	const chasing = await readCustomerChases(locals.supabase, organisationId, customerId).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpNotFound, 'No such customer is in these books.');
		throw failure;
	});
	return { ...chasing, agedDebtsHref: booksAgedDebtsPathOf(organisationId) };
}
