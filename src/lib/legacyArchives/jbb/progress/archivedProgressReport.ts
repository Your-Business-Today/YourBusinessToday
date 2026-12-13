import { counted } from '../requests/requestRegister';
import { cardDayOf } from './progressDates';
import { keptDateOf } from '../requests/requestReadings';

/** One progress report as the portal's ProgressReports table kept it, with how many updates it gathered. */
export type ArchivedProgressReport = {
	progressReportId: string;
	projectId: string;
	title: string;
	periodStart: string;
	periodEnd: string;
	createdAt: string;
	createdByEmail: string;
	selectionCount: number;
};

/** A progress report from its archived row; the reader counts the updates it selected. */
export function archivedProgressReportOf(fields: Record<string, string>, selectionCount: number): ArchivedProgressReport {
	return {
		progressReportId: fields.ProgressReportId ?? '',
		projectId: fields.ProjectId ?? '',
		title: fields.Title ?? '',
		periodStart: fields.PeriodStart ?? '',
		periodEnd: fields.PeriodEnd ?? '',
		createdAt: fields.CreatedAt ?? '',
		createdByEmail: fields.CreatedByEmail ?? '',
		selectionCount
	};
}

/** The period a report covers as the Progress page wrote it: "01 Oct 2026 – 07 Oct 2026", "From …", "To …". */
export function reportPeriodOf(report: ArchivedProgressReport): string {
	const start = cardDayOf(report.periodStart);
	const end = cardDayOf(report.periodEnd);
	if (start !== '' && end !== '') return `${start} – ${end}`;
	if (start !== '') return `From ${start}`;
	if (end !== '') return `To ${end}`;
	return 'No period set';
}

/** How many groups of photographs the report gathered: "3 photo groups". */
export function reportGroupsOf(report: ArchivedProgressReport): string {
	return counted(report.selectionCount, 'photo group');
}

/** Who wrote the report and when: "created 07/10/2026 by pm@example". */
export function reportMadeByOf(report: ArchivedProgressReport): string {
	return `created ${keptDateOf(report.createdAt)} by ${report.createdByEmail}`;
}

/** Reports newest first, as the panel listed them. */
export function reportsNewestFirst(reports: ArchivedProgressReport[]): ArchivedProgressReport[] {
	return [...reports].sort((first, second) => second.createdAt.localeCompare(first.createdAt));
}
