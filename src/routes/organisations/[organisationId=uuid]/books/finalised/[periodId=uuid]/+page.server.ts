import { error } from '@sveltejs/kit';
import { finalisedPeriodWords } from '$lib/data/books/finalising/finalisedPeriod';
import { describePeriod } from '$lib/data/books/finalising/finalisingPeriod';
import { keptStatementList } from '$lib/data/books/finalising/keptStatements';
import { finalisedPeriodsPathOf } from '$lib/data/books/page/finalisedPeriodPaths';
import { readFinalisedPeriod } from '$lib/server/books/finalising/finalisedPeriodRecords';
import type { PageServerLoad } from './$types';

const httpNotFound = 404;

export const load: PageServerLoad = async ({ locals, params, parent }) => {
	const { booksOrganisation } = await parent();
	const period = await readFinalisedPeriod(locals.supabase, booksOrganisation.id, params.periodId);
	if (period === null) error(httpNotFound, 'These books hold no such finalised period.');
	return {
		name: describePeriod(period),
		words: finalisedPeriodWords(period),
		statements: keptStatementList(period.statements),
		listHref: finalisedPeriodsPathOf(booksOrganisation.id)
	};
};
