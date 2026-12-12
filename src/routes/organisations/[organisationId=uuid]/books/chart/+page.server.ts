import { readChartPage } from '$lib/server/books/chartPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { chartPresses } from '$lib/server/books/presses/chartPresses';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read its chart and settings. */
export const load: PageServerLoad = async ({ parent }) => {
	const { booksOrganisation } = await parent();
	return { chart: await readChartPage(supabaseServiceClient(), booksOrganisation.id) };
};

export const actions = {
	addLedgerAccount: pressing(chartPresses.addLedgerAccount),
	renameLedgerAccount: pressing(chartPresses.renameLedgerAccount),
	archiveLedgerAccount: pressing(chartPresses.archiveLedgerAccount),
	restoreLedgerAccount: pressing(chartPresses.restoreLedgerAccount),
	addCostCentre: pressing(chartPresses.addCostCentre),
	archiveCostCentre: pressing(chartPresses.archiveCostCentre),
	restoreCostCentre: pressing(chartPresses.restoreCostCentre),
	setCostCentreProject: pressing(chartPresses.setCostCentreProject),
	changeBooksSettings: pressing(chartPresses.changeBooksSettings)
} satisfies Actions;
