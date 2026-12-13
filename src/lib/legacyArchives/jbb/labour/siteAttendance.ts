import { shortDayOf } from '../progress/progressDates';

const ukClock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/London' });
const registerLength = 60;

/** One signing-in on the site register as the portal's SiteAttendances table kept it. */
export type ArchivedAttendance = {
	siteAttendanceId: string;
	workDate: string;
	signedInAt: string;
	day: string;
	workerName: string;
	signedIn: string;
	signedOut: string;
	hasSignedOut: boolean;
};

/** A signing-in from its archived row, its times on the UK clock the register showed them on. */
export function archivedAttendanceOf(fields: Record<string, string>, workerNames: Map<string, string>): ArchivedAttendance {
	const signedOutAt = fields.SignedOutAt ?? '';
	return {
		siteAttendanceId: fields.SiteAttendanceId ?? '',
		workDate: fields.WorkDate ?? '',
		signedInAt: fields.SignedInAt ?? '',
		day: shortDayOf(fields.WorkDate ?? ''),
		workerName: workerNames.get(fields.WorkerId ?? '') ?? '',
		signedIn: clockOf(fields.SignedInAt ?? ''),
		signedOut: clockOf(signedOutAt),
		hasSignedOut: signedOutAt !== ''
	};
}

/** The register as the tab showed it: newest first, the latest sixty. */
export function registerNewestFirst(attendances: ArchivedAttendance[]): ArchivedAttendance[] {
	const sorted = [...attendances].sort((first, second) => second.workDate.localeCompare(first.workDate) || second.signedInAt.localeCompare(first.signedInAt));
	return sorted.slice(0, registerLength);
}

function clockOf(kept: string): string {
	const moment = Date.parse(kept);
	if (kept === '' || Number.isNaN(moment)) return '';
	return ukClock.format(moment);
}
