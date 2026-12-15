import type { SupabaseClient } from '@supabase/supabase-js';
import { purchaseOrderOf } from '$lib/legacyArchives/jbb/workOrders/purchaseOrderView';
import { readFieldsOf } from '../progress/progressTables';
import { readWorkOrdersOf } from './workOrdersReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const directoryUsers = 'DirectoryUsers';

/** One work order's purchase order as the portal printed it; none for no such project or order. */
export async function readPurchaseOrderOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string, workOrderId: string) {
	const workOrders = await readWorkOrdersOf(supabase, archive, projectId);
	if (workOrders === null) return null;
	const { project, projectFields, kept } = workOrders;
	const users = await readFieldsOf(supabase, archive.id, directoryUsers);
	const purchaseOrder = purchaseOrderOf(kept, workOrderId, projectFields, users);
	if (purchaseOrder === null) return null;
	return { project, purchaseOrder };
}
