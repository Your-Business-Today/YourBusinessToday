import { archiveHref } from '../jbbArchiveSite';

/** The archive's page for an order's purchase order, at the old portal's own path. */
export function purchaseOrderHrefOf(projectId: string, workOrderId: string): string {
	return archiveHref(`/projects/${projectId}/work-orders/${workOrderId}/po`);
}

/** The archive's Work Orders tab of a project. */
export function workOrdersHrefOf(projectId: string): string {
	return archiveHref(`/projects/${projectId}/work-orders`);
}
