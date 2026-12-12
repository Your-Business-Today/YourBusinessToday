import { weekdayLabelOf } from '$lib/data/staff/leave/leaveRules';
import { engagementLabels } from '$lib/data/staff/staffRules';
import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import type { StaffDetails } from '$lib/data/staff/staffDetails';

export const staffTitle = 'Staff';
export const registerPanelTitle = 'The register';
export const addPersonTitle = 'Add someone';
export const recordPanelTitle = 'Their record';
export const historyPanelTitle = 'Changes to the record';
export const documentsPanelTitle = 'Documents';
export const noStaffMessage = 'Nobody you can read is on the register yet.';
export const noDocumentsMessage = 'No documents are kept on this record yet.';
export const personAdded = 'Added to the register.';
export const recordSaved = 'Record saved.';
export const documentAdded = 'Document kept on the record.';
export const noLogin = 'No login';
export const noLineManager = 'Nobody';
export const stillWorking = 'Still working here';

export function staffIntroduction(organisationName: string): string {
	return `Everyone who works for ${organisationName}. A record is read only by its person, their line manager and the directors.`;
}

export const notADirectorNote = 'Only a sitting director keeps the register. A YBT administrator names directors on the organisation page.';

/** How someone is engaged, in words. */
export function engagementInWords(details: StaffDetails): string {
	return engagementLabels[details.engagement];
}

/** When they started, and when they left where they have. */
export function serviceInWords(details: StaffDetails): string {
	const started = `Started ${dayInWords(details.startDate)}`;
	if (details.leavingDate === null) return started;
	return `${started}, left ${dayInWords(details.leavingDate)}`;
}

/** Their working pattern, as days and hours a week. */
export function workingPatternInWords(details: StaffDetails): string {
	const days = details.workingWeekdays.map(weekdayLabelOf).join(', ');
	return `${details.workingDaysPerWeek} days, ${details.hoursPerWeek} hours a week (${days})`;
}

/** Their right-to-work check, and when it runs out where it does. */
export function rightToWorkInWords(details: StaffDetails): string {
	if (details.rightToWorkCheckedOn === null) return 'Not recorded';
	const checked = `Checked ${dayInWords(details.rightToWorkCheckedOn)}`;
	if (details.rightToWorkExpiresOn === null) return checked;
	return `${checked}, runs out ${dayInWords(details.rightToWorkExpiresOn)}`;
}

/** Their emergency contact on one line. */
export function emergencyContactInWords(details: StaffDetails): string {
	const parts = [details.emergencyContactName, details.emergencyContactRelationship, details.emergencyContactPhone];
	const given = parts.filter((part) => part !== '');
	if (given.length === 0) return 'Not recorded';
	return given.join(', ');
}
