import { error } from '@sveltejs/kit';
import { booksAgedDebtsPathOf } from '$lib/data/books/page/agedDebtPaths';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import type { ChaserDraft } from '$lib/data/books/chasers/chaserDraft';
import { findChasersFor } from '$lib/server/books/chasers/readChaserDrafts';
import { readCustomerChases, type CustomerChases } from './readChases';

const httpNotFound = 404;

/** One customer's chasing and the chasers waiting to send, with the way back to the aged debts, or not found when the books hold no such customer. */
export async function readCustomerChasesOnPage(locals: App.Locals, organisationId: string, customerId: string): Promise<CustomerChases & { chasers: ChaserDraft[]; agedDebtsHref: string }> {
	const chasing = await readCustomerChases(locals.supabase, organisationId, customerId).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpNotFound, 'No such customer is in these books.');
		throw failure;
	});
	const chasers = await findChasersFor(locals.supabase, organisationId, customerId);
	return { ...chasing, chasers, agedDebtsHref: booksAgedDebtsPathOf(organisationId) };
}
