import { keptItemsOf, keptStringsOf, propertyOf, textOf, textsOf } from './reportJson';

/** One line of the report's Look Ahead, struck through once done. */
export type LookAheadItem = { text: string; isDone: boolean };

/** One work order's attendance as the report recorded it for the week. */
export type AttendanceLine = { workOrderId: string; attendanceDays: number | null; scope: string; daysOnSite: string[] };

/** One weekly Contractor's Report as the portal's ContractorsReports table kept it: the fields a person entered. */
export type ArchivedContractorsReport = {
	contractorsReportId: string;
	projectId: string;
	number: string;
	periodStart: string;
	periodEnd: string;
	valuationNumber: string;
	programmeReference: string;
	preparedByName: string;
	issuedTo: string;
	dateOfIssue: string;
	lookAhead: LookAheadItem[];
	neighbours: string;
	healthAndSafety: string;
	buildingControlLiaison: string;
	buildingControlContact: string;
	attendance: AttendanceLine[];
	selectedUpdateIds: string[];
	excludedPhotoIds: string[];
	rewriteJson: string;
};

/** A Contractor's Report from its archived row, its JSON columns read into lists. */
export function archivedContractorsReportOf(fields: Record<string, string>): ArchivedContractorsReport {
	return {
		contractorsReportId: fields.ContractorsReportId ?? '',
		projectId: fields.ProjectId ?? '',
		number: fields.Number ?? '',
		periodStart: fields.PeriodStart ?? '',
		periodEnd: fields.PeriodEnd ?? '',
		valuationNumber: fields.ValuationNumber ?? '',
		programmeReference: fields.ProgrammeReference ?? '',
		preparedByName: fields.PreparedByName ?? '',
		issuedTo: fields.IssuedTo ?? '',
		dateOfIssue: fields.DateOfIssue ?? '',
		lookAhead: keptItemsOf(fields.LookAheadJson).map((item) => ({ text: textOf(item, 'text'), isDone: propertyOf(item, 'isDone') === true })),
		neighbours: fields.Neighbours ?? '',
		healthAndSafety: fields.HealthAndSafety ?? '',
		buildingControlLiaison: fields.BuildingControlLiaison ?? '',
		buildingControlContact: fields.BuildingControlContact ?? '',
		attendance: keptItemsOf(fields.AttendanceJson).map(attendanceLineOf),
		selectedUpdateIds: keptStringsOf(fields.SelectedUpdateIdsJson),
		excludedPhotoIds: keptStringsOf(fields.ExcludedPhotoIdsJson),
		rewriteJson: fields.RewriteJson ?? ''
	};
}

function attendanceLineOf(item: Record<string, unknown>): AttendanceLine {
	const days = propertyOf(item, 'attendanceDays');
	return {
		workOrderId: textOf(item, 'workOrderId'),
		attendanceDays: typeof days === 'number' ? days : null,
		scope: textOf(item, 'scope'),
		daysOnSite: textsOf(item, 'daysOnSite')
	};
}

/** The report's name as the portal wrote it, "Contractor's Report No. 30". */
export function reportTitleOf(report: ArchivedContractorsReport): string {
	return `Contractor's Report No. ${report.number}`;
}

/** Reports newest first by the week they end, then by number, as the list showed them. */
export function reportsNewestFirst(reports: ArchivedContractorsReport[]): ArchivedContractorsReport[] {
	const byNumber = (first: ArchivedContractorsReport, second: ArchivedContractorsReport) => Number(second.number) - Number(first.number);
	return [...reports].sort((first, second) => second.periodEnd.localeCompare(first.periodEnd) || byNumber(first, second));
}

/** An entered field as the report printed it, '—' when blank. */
export function enteredOf(value: string): string {
	return value.trim() === '' ? '—' : value;
}
