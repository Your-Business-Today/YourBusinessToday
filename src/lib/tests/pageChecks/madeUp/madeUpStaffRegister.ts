import { madeUpColleagueId, madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';
import { dateDaysAgo } from './madeUpFollowUps';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpSicknessOf } from './madeUpStaffAbsence';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

export const madeUpStaffRecordId = '44444444-4444-4444-8444-444444444444';
const viewerRecordId = '44444444-4444-4444-8444-555555555555';
const requestId = '44444444-4444-4444-8444-666666666666';
const daysAhead = -30;
const daysAheadTheRequestEnds = -32;
const switchedOn = ['sales', 'staff', 'boardroom'];

const director = {
	id: '44444444-4444-4444-8444-777777777777',
	organisation_id: madeUpOrganisationId,
	account_id: madeUpViewer.id,
	director_name: 'Sam Carter',
	named_at: '2026-01-05T09:00:00Z',
	stood_down_at: null
};

function memberRow(id: string, accountId: string): MadeUpRow {
	return { id, organisation_id: madeUpOrganisationId, account_id: accountId, added_at: '2026-02-02T09:00:00Z' };
}

function versionRow(staffMemberId: string, fullName: string, jobTitle: string, lineManagerId: string | null): MadeUpRow {
	return {
		staff_member_id: staffMemberId,
		full_name: fullName,
		job_title: jobTitle,
		engagement: 'employee',
		start_date: '2024-03-04',
		leaving_date: null,
		line_manager_id: lineManagerId,
		working_days_per_week: 5,
		working_weekdays: [1, 2, 3, 4, 5],
		hours_per_week: 37.5,
		emergency_contact_name: '',
		emergency_contact_relationship: '',
		emergency_contact_phone: '',
		right_to_work_checked_on: '2024-03-01',
		right_to_work_expires_on: null,
		saved_by: madeUpViewer.id,
		saved_at: '2026-02-02T09:00:00Z'
	};
}

const waitingRequest = {
	id: requestId,
	staff_member_id: madeUpStaffRecordId,
	first_day: dateDaysAgo(daysAhead),
	last_day: dateDaysAgo(daysAheadTheRequestEnds),
	day_part: 'whole',
	days_counted: 3,
	note: 'Family wedding',
	requested_at: '2026-12-01T09:00:00Z'
};

const peopleOnTheOrganisation = [
	{ id: madeUpViewer.id, display_name: 'Sam Carter', email: madeUpViewer.email, is_manager: true, created_at: '2026-01-05T09:00:00Z' },
	{ id: madeUpColleagueId, display_name: 'Priya Nair', email: 'priya.nair@example.test', is_manager: false, created_at: '2026-02-02T09:00:00Z' }
];

/** An organisation with Staff on, where the viewer sits as a director, and its register as wanted: holiday waiting or not. */
export function staffRegisterHolding(isAnyoneOnIt: boolean): MadeUpData {
	const members = isAnyoneOnIt ? [memberRow(madeUpStaffRecordId, madeUpColleagueId), memberRow(viewerRecordId, madeUpViewer.id)] : [];
	const versions = isAnyoneOnIt
		? [
				versionRow(madeUpStaffRecordId, 'Priya Nair', 'Account manager', viewerRecordId),
				versionRow(viewerRecordId, 'Sam Carter', 'Managing director', null)
			]
		: [];
	const modules = switchedOn.map((module) => ({ organisation_id: madeUpOrganisationId, module, is_on: true }));
	const tables = {
		organisation_modules: modules,
		boardroom_directors: [director],
		staff_members: members,
		staff_member_versions: versions,
		staff_documents: [],
		staff_leave_settings: [],
		staff_leave_allowances: [],
		staff_leave_requests: isAnyoneOnIt ? [waitingRequest] : [],
		staff_leave_decisions: [],
		staff_absences: isAnyoneOnIt ? [madeUpSicknessOf(madeUpStaffRecordId)] : [],
		staff_absence_removals: []
	};
	return madeUpTogether(madeUpStaffMember, { tables, functions: { ...madeUpStaffMember.functions, organisation_people: peopleOnTheOrganisation } });
}
