import type { BadgeTone } from '$lib/components/site/badgeTones';
import { hoursOf, twoPlacesOf } from './labourMoney';
import { shortDayOf } from '../progress/progressDates';

const keptTrue = 'true';

/** The portal's TimesheetStatus, by the number the export kept. */
export const TimesheetStatus = { submitted: '0', approved: '1', rejected: '2' } as const;

const statusReadings: Record<string, { label: string; tone: BadgeTone }> = {
	[TimesheetStatus.submitted]: { label: 'Submitted', tone: 'neutral' },
	[TimesheetStatus.approved]: { label: 'Approved', tone: 'positive' },
	[TimesheetStatus.rejected]: { label: 'Rejected', tone: 'negative' }
};

/** One day's hours as the portal's Timesheets table kept them, with the worker's name. */
export type ArchivedTimesheet = {
	timesheetId: string;
	workerId: string;
	workerName: string;
	workedOn: string;
	day: string;
	costCode: string;
	isUncoded: boolean;
	hours: string;
	cost: string;
	statusLabel: string;
	statusTone: BadgeTone;
	rejectionReason: string;
	isFiledLate: boolean;
	isEnteredByOffice: boolean;
};

/** A timesheet from its archived row; the reader names the worker. */
export function archivedTimesheetOf(fields: Record<string, string>, workerNames: Map<string, string>): ArchivedTimesheet {
	const status = fields.Status ?? TimesheetStatus.submitted;
	const costCode = fields.CostCode ?? '';
	const reading = statusReadings[status] ?? statusReadings[TimesheetStatus.submitted];
	return {
		timesheetId: fields.TimesheetId ?? '',
		workerId: fields.WorkerId ?? '',
		workerName: workerNames.get(fields.WorkerId ?? '') ?? fields.PersonEmail ?? '',
		workedOn: fields.WorkedOn ?? '',
		day: shortDayOf(fields.WorkedOn ?? ''),
		costCode,
		isUncoded: costCode === '',
		hours: hoursOf(fields.Hours ?? ''),
		cost: status === TimesheetStatus.approved ? twoPlacesOf(fields.CostAmount ?? '') : '—',
		statusLabel: reading.label,
		statusTone: reading.tone,
		rejectionReason: fields.RejectionReason ?? '',
		isFiledLate: fields.IsFiledLate === keptTrue,
		isEnteredByOffice: (fields.EnteredByEmail ?? '') !== ''
	};
}

/** The week's timesheets in day order, then by worker, as the tab listed them. */
export function timesheetsInDayOrder(timesheets: ArchivedTimesheet[]): ArchivedTimesheet[] {
	return [...timesheets].sort((first, second) => first.workedOn.localeCompare(second.workedOn) || first.workerName.localeCompare(second.workerName));
}
