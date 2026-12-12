import type { StaffDetails, StaffMember } from '$lib/data/staff/staffDetails';
import type { Engagement } from '$lib/data/staff/staffRules';
import { mondayToFriday } from '$lib/data/staff/leave/leaveRules';

export const staffMemberColumns = 'id, organisation_id, account_id, added_at';

export const staffVersionColumns =
	'staff_member_id, full_name, job_title, engagement, start_date, leaving_date, line_manager_id, working_days_per_week, working_weekdays, ' +
	'hours_per_week, emergency_contact_name, emergency_contact_relationship, emergency_contact_phone, ' +
	'right_to_work_checked_on, right_to_work_expires_on, saved_by, saved_at';

type Row = Record<string, unknown>;

const optionalText = (value: unknown): string | null => (value === null || value === undefined ? null : String(value));

const weekdaysOf = (value: unknown): number[] => (Array.isArray(value) ? value.map(Number) : [...mondayToFriday]);

/** What one saved version of a record says of the person. */
export function parseStaffDetails(row: Row): StaffDetails {
	return {
		fullName: String(row.full_name),
		jobTitle: String(row.job_title ?? ''),
		engagement: row.engagement as Engagement,
		startDate: String(row.start_date),
		leavingDate: optionalText(row.leaving_date),
		lineManagerId: optionalText(row.line_manager_id),
		workingDaysPerWeek: Number(row.working_days_per_week),
		workingWeekdays: weekdaysOf(row.working_weekdays),
		hoursPerWeek: Number(row.hours_per_week),
		emergencyContactName: String(row.emergency_contact_name ?? ''),
		emergencyContactRelationship: String(row.emergency_contact_relationship ?? ''),
		emergencyContactPhone: String(row.emergency_contact_phone ?? ''),
		rightToWorkCheckedOn: optionalText(row.right_to_work_checked_on),
		rightToWorkExpiresOn: optionalText(row.right_to_work_expires_on)
	};
}

/** A person on the register, from their row and the latest version of their record. */
export function parseStaffMember(memberRow: Row, latestVersion: Row): StaffMember {
	return {
		...parseStaffDetails(latestVersion),
		id: String(memberRow.id),
		organisationId: String(memberRow.organisation_id),
		accountId: optionalText(memberRow.account_id),
		addedAt: String(memberRow.added_at),
		savedAt: String(latestVersion.saved_at)
	};
}

/** The columns a version of a record is kept in. */
export function staffVersionRow(staffMemberId: string, details: StaffDetails, savedBy: string): Row {
	return {
		staff_member_id: staffMemberId,
		full_name: details.fullName,
		job_title: details.jobTitle,
		engagement: details.engagement,
		start_date: details.startDate,
		leaving_date: details.leavingDate,
		line_manager_id: details.lineManagerId,
		working_days_per_week: details.workingDaysPerWeek,
		working_weekdays: details.workingWeekdays,
		hours_per_week: details.hoursPerWeek,
		emergency_contact_name: details.emergencyContactName,
		emergency_contact_relationship: details.emergencyContactRelationship,
		emergency_contact_phone: details.emergencyContactPhone,
		right_to_work_checked_on: details.rightToWorkCheckedOn,
		right_to_work_expires_on: details.rightToWorkExpiresOn,
		saved_by: savedBy
	};
}
