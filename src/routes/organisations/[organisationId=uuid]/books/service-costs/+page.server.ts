import { monthOfDay, shiftMonth, validateMonthKey } from '$lib/data/books/monthKey';
import { ukToday } from '$lib/data/ukClock';
import { readServiceCosts } from '$lib/server/books/serviceCosts/readServiceCosts';
import { pressing } from '$lib/server/books/presses/booksPress';
import { serviceCostPresses } from '$lib/server/books/presses/serviceCostPresses';
import type { Actions, PageServerLoad } from './$types';

const monthBefore = -1;

function monthOf(url: URL): string {
	const asked = url.searchParams.get('month') ?? '';
	const isMonth = validateMonthKey('month', asked) === null;
	return isMonth ? asked : shiftMonth(monthOfDay(ukToday()), monthBefore);
}

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { booksOrganisation } = await parent();
	return { register: await readServiceCosts(locals.supabase, booksOrganisation.id, monthOf(url)) };
};

export const actions = {
	recordServiceCost: pressing(serviceCostPresses.recordServiceCost),
	setServicePayer: pressing(serviceCostPresses.setServicePayer)
} satisfies Actions;
