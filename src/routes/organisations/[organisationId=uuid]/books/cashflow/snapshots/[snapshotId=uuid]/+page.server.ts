import { readCashflowSnapshotOnPage } from '$lib/server/books/cashflowSnapshots/snapshotsOnPage';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read the snapshot. */
export const load: PageServerLoad = async ({ parent, params }) => {
	const { booksOrganisation } = await parent();
	return readCashflowSnapshotOnPage(supabaseServiceClient(), booksOrganisation.id, params.snapshotId);
};
