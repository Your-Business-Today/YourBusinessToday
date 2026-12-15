import { error } from '@sveltejs/kit';
import { readPurchaseOrderOf } from '$lib/server/legacyArchives/jbb/workOrders/purchaseOrderReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchOrder = 'The export kept no work order at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchOrder);
	const purchaseOrder = await readPurchaseOrderOf(locals.supabase, archive, params.projectId, params.workOrderId);
	if (purchaseOrder === null) error(notFound, noSuchOrder);
	return purchaseOrder;
};
