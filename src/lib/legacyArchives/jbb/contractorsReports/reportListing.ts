import { headingDayOf } from './reportDates';
import type { ArchivedContractorsReport } from './archivedContractorsReport';

const projectsAddress = '/archive/jbb/projects';

/** Where a project's Contractor's Reports are listed. */
export function contractorsReportsHrefOf(projectId: string): string {
	return `${projectsAddress}/${projectId}/progress/contractors-reports`;
}

/** Where one report is read. */
export function contractorsReportHrefOf(report: ArchivedContractorsReport): string {
	return `${contractorsReportsHrefOf(report.projectId)}/${report.contractorsReportId}`;
}

/** The week the report covers, "Friday 18 September 2026 – Thursday 24 September 2026". */
export function reportPeriodOf(report: ArchivedContractorsReport): string {
	return `${headingDayOf(report.periodStart)} – ${headingDayOf(report.periodEnd)}`;
}

/** How many progress updates the report printed from. */
export function selectedUpdateCountOf(report: ArchivedContractorsReport): number {
	const selected = report.selectedUpdateIds;
	return selected.length;
}
