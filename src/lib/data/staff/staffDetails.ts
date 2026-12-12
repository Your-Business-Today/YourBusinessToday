import type { Engagement } from './staffRules';

/** Everything the register says of one person, as one saved version of their record holds it. */
export type StaffDetails = {
	fullName: string;
	jobTitle: string;
	engagement: Engagement;
	startDate: string;
	leavingDate: string | null;
	lineManagerId: string | null;
	workingDaysPerWeek: number;
	workingWeekdays: number[];
	hoursPerWeek: number;
	emergencyContactName: string;
	emergencyContactRelationship: string;
	emergencyContactPhone: string;
	rightToWorkCheckedOn: string | null;
	rightToWorkExpiresOn: string | null;
};

/** A person on the register: who they are, their login where they have one, and their record as last saved. */
export type StaffMember = StaffDetails & {
	id: string;
	organisationId: string;
	accountId: string | null;
	addedAt: string;
	savedAt: string;
};

/** One saved version of a person's record, and who saved it: the rows of its history. */
export type StaffRecordVersion = StaffDetails & {
	savedAt: string;
	savedByName: string;
};

export const staffDetailFields = [
	'fullName',
	'jobTitle',
	'engagement',
	'startDate',
	'leavingDate',
	'lineManagerId',
	'workingDaysPerWeek',
	'workingWeekdays',
	'hoursPerWeek',
	'emergencyContactName',
	'emergencyContactRelationship',
	'emergencyContactPhone',
	'rightToWorkCheckedOn',
	'rightToWorkExpiresOn'
] as const satisfies readonly (keyof StaffDetails)[];

export type StaffDetailField = (typeof staffDetailFields)[number];

/** Whether the person has left on or before the day: a leaver keeps their record, dated. */
export function hasLeft(member: StaffDetails, today: string): boolean {
	if (member.leavingDate === null) return false;
	return member.leavingDate <= today;
}

/** A login on the organisation that can be linked to a record. */
export type StaffLogin = { id: string; name: string };
