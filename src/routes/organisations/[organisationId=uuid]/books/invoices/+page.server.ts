import { ukClockAt } from '$lib/data/ukClock';
import { invoicesTabCookie, rememberedInvoicesTab } from '$lib/data/books/page/invoicesTab';
import { readInvoicesPage } from '$lib/server/books/invoicesPage';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { pressing } from '$lib/server/books/presses/booksPress';
import { moneyInPresses } from '$lib/server/books/presses/moneyInPresses';
import type { Actions, PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read its sendings and schedules. */
export const load: PageServerLoad = async ({ locals, parent, cookies }) => {
	const { booksOrganisation } = await parent();
	const today = ukClockAt(new Date()).date;
	const clients = { asPerson: locals.supabase, afterAccessCheck: supabaseServiceClient() };
	const page = await readInvoicesPage(clients, booksOrganisation.id, today);
	return { page, rememberedTab: rememberedInvoicesTab(cookies.get(invoicesTabCookie)) };
};

export const actions = {
	addCustomer: pressing(moneyInPresses.addCustomer),
	runBillingSchedules: pressing(moneyInPresses.runBillingSchedules),
	changeCustomer: pressing(moneyInPresses.changeCustomer),
	archiveCustomer: pressing(moneyInPresses.archiveCustomer),
	restoreCustomer: pressing(moneyInPresses.restoreCustomer),
	pauseSchedule: pressing(moneyInPresses.pauseSchedule),
	resumeSchedule: pressing(moneyInPresses.resumeSchedule),
	endSchedule: pressing(moneyInPresses.endSchedule)
} satisfies Actions;
