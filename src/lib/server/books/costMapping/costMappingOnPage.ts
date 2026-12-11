import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { CostMapping, InvoiceToMap } from '$lib/data/books/costMapping/costMapping';
import { booksCostsPathOf } from '$lib/data/books/page/booksPaths';
import { costsToMapPathOf } from '$lib/data/books/page/costMappingPaths';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { readCostMapping } from './readCostMappings';

const httpNotFound = 404;

/** One cost's page: how it is mapped, the invoices it may be mapped to and the ways back. */
export type CostMappingOnPage = { mapping: CostMapping; invoices: InvoiceToMap[]; costsHref: string; costsToMapHref: string };

export async function readCostMappingOnPage(supabase: SupabaseClient, organisationId: string, expenseId: string): Promise<CostMappingOnPage> {
	const reading = await readCostMapping(supabase, organisationId, expenseId).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpNotFound, 'No such cost is in these books.');
		throw failure;
	});
	return { ...reading, costsHref: booksCostsPathOf(organisationId), costsToMapHref: costsToMapPathOf(organisationId) };
}
