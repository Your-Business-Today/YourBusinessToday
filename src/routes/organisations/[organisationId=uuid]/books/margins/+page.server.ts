import { error } from '@sveltejs/kit';
import { askedPeriodOf } from '$lib/data/books/page/booksPeriodQuery';
import { marginTablesOf } from '$lib/data/books/page/marginRows';
import { marginWords } from '$lib/data/books/margins/describeMargins';
import { ukClockAt } from '$lib/data/ukClock';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { readMargins } from '$lib/server/books/margins/readMargins';
import type { PageServerLoad } from './$types';

const httpBadRequest = 400;

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { booksOrganisation } = await parent();
	const asked = askedPeriodOf(url.searchParams);
	const report = await readMargins(locals.supabase, booksOrganisation.id, asked, ukClockAt(new Date()).date).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpBadRequest, failure.message);
		throw failure;
	});
	const { start, end, total } = report;
	return { start, end, totalWords: marginWords(total), ...marginTablesOf(booksOrganisation.id, report) };
};
