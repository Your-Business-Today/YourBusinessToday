import { objectSchema, type McpAction } from '../actionTypes';
import { moduleAction } from '../organisationModuleGate';
import { keepAbsence, showAbsenceSummaries, showPersonAbsence, showTeamCalendar, takeOffAbsence } from './absenceRuns';
import { absenceIdField, absenceProperties, absenceRemovalReasonField, calendarMonthField, summaryDayField } from './absenceSchemas';
import { staffMemberField, staffOrganisationField } from './staffSchemas';

export const absenceActions: McpAction[] = [
	moduleAction('staff', {
		name: 'read_team_calendar',
		area: 'staff',
		audience: 'everyone',
		isWrite: false,
		summary: 'read who on the register is off in a month, from approved holiday and recorded absence, with the bank holidays; never why',
		inputSchema: objectSchema({ organisationId: staffOrganisationField, month: calendarMonthField }, ['organisationId']),
		run: showTeamCalendar
	}),
	moduleAction('staff', {
		name: 'read_staff_absence',
		area: 'staff',
		audience: 'everyone',
		isWrite: false,
		summary:
			"read one person's absence: every spell with its kind and days, the leave year's sickness spells, days and Bradford factor, and their fit notes",
		inputSchema: objectSchema({ organisationId: staffOrganisationField, staffMemberId: staffMemberField, day: summaryDayField }, [
			'organisationId',
			'staffMemberId'
		]),
		run: showPersonAbsence
	}),
	moduleAction('staff', {
		name: 'record_absence',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary:
			'record a spell of sickness or other absence for yourself, or as their line manager or a director; its kind and days, never a medical reason',
		guidance:
			'Sickness past seven days needs its fit note kept on their record first (grant_staff_document_upload then record_staff_document, as a fit note); give its id.',
		inputSchema: objectSchema({ organisationId: staffOrganisationField, staffMemberId: staffMemberField, ...absenceProperties }, [
			'organisationId',
			'staffMemberId',
			'kind',
			'firstDay',
			'lastDay'
		]),
		run: keepAbsence
	}),
	moduleAction('staff', {
		name: 'remove_absence',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary: 'take an absence recorded by mistake off the record, with the reason; their line manager or a director',
		inputSchema: objectSchema({ organisationId: staffOrganisationField, absenceId: absenceIdField, reason: absenceRemovalReasonField }, [
			'organisationId',
			'absenceId',
			'reason'
		]),
		run: takeOffAbsence
	}),
	moduleAction('staff', {
		name: 'read_absence_summary',
		area: 'staff',
		audience: 'everyone',
		isWrite: false,
		summary: "read everyone's absence for a leave year: sickness spells, days and Bradford factor, and other absence; directors only",
		inputSchema: objectSchema({ organisationId: staffOrganisationField, day: summaryDayField }, ['organisationId']),
		run: showAbsenceSummaries
	})
];
