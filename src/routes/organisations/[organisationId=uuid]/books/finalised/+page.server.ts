import { finalisedPeriodWords } from '$lib/data/books/finalising/finalisedPeriod';
import { describePeriod } from '$lib/data/books/finalising/finalisingPeriod';
import { finalisedPeriodPathOf } from '$lib/data/books/page/finalisedPeriodPaths';
import { readFinalisedPeriods } from '$lib/server/books/finalising/finalisedPeriodRecords';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	const periods = await readFinalisedPeriods(locals.supabase, booksOrganisation.id);
	return {
		periods: periods.map((period) => ({
			id: period.id,
			name: describePeriod(period),
			words: finalisedPeriodWords(period),
			href: finalisedPeriodPathOf(booksOrganisation.id, period.id)
		}))
	};
};
