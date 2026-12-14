import { counted } from './requestRegister';
import type { ArchivedRequest } from './archivedRequest';

/** The line under the RFIs heading: how many, how many still active and overdue, and across how many projects. */
export function rfisSummaryOf(rfis: (ArchivedRequest & { projectName: string })[]): string {
	const activeCount = rfis.filter((rfi) => !rfi.isClosed).length;
	const overdueCount = rfis.filter((rfi) => rfi.isOverdue).length;
	const projectCount = new Set(rfis.map((rfi) => rfi.projectId)).size;
	return `${rfis.length} total · ${activeCount} active · ${overdueCount} overdue · across ${counted(projectCount, 'project')}`;
}
