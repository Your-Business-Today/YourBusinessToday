import type { SupabaseClient } from '@supabase/supabase-js';
import { error } from '@sveltejs/kit';
import type { CisReturn } from '$lib/data/books/cis/cisReturn';
import { taxMonthDaysOf } from '$lib/data/books/cis/taxMonths';
import { ukToday } from '$lib/data/ukClock';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { readCisReturn } from './cisReturns';

const httpNotFound = 404;

/** A tax month's return for its page, with whether it can be marked filed now, or not found when the month is not one. */
export async function readCisReturnOnPage(supabase: SupabaseClient, organisationId: string, taxMonth: string): Promise<{ cisReturn: CisReturn; canMarkFiled: boolean }> {
	const cisReturn = await readCisReturn(supabase, organisationId, taxMonth).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpNotFound, 'No such tax month.');
		throw failure;
	});
	const isOver = taxMonthDaysOf(cisReturn.taxMonth).endsOn < ukToday();
	return { cisReturn, canMarkFiled: isOver && cisReturn.filed === null };
}
