import { objectSchema, textField, type McpAction } from '../actionTypes';
import { moduleAction } from '../organisationModuleGate';
import { keepAllowance, keepLeaveSettings, showLeaveSettings, showLeaveWaiting, showPersonLeave } from './leaveRuns';
import { allowanceProperties, leaveSettingFieldNames, leaveSettingProperties } from './leaveSchemas';
import { staffMemberField, staffOrganisationField } from './staffSchemas';

const organisationOnly = objectSchema({ organisationId: staffOrganisationField }, ['organisationId']);
const dayField = textField('Any day in the leave year to show, as 2026-11-30; leave out for this one');

export const leaveActions: McpAction[] = [
	moduleAction('staff', {
		name: 'read_leave_settings',
		area: 'staff',
		audience: 'everyone',
		isWrite: false,
		summary: 'read how an organisation counts holiday: when its leave year starts, the full-time allowance, bank holidays and carry over',
		inputSchema: organisationOnly,
		run: showLeaveSettings
	}),
	moduleAction('staff', {
		name: 'save_leave_settings',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary: 'save how an organisation counts holiday; directors only, every field given each time',
		guidance: 'Read them with read_leave_settings first and give back every field, changed or not. Each save is kept, so the history stays.',
		inputSchema: objectSchema({ organisationId: staffOrganisationField, ...leaveSettingProperties }, ['organisationId', ...leaveSettingFieldNames]),
		run: keepLeaveSettings
	}),
	moduleAction('staff', {
		name: 'read_staff_leave',
		area: 'staff',
		audience: 'everyone',
		isWrite: false,
		summary: "read one person's holiday for a leave year: allowance, carry over, bank holidays, days taken, waiting and left, and every request",
		inputSchema: objectSchema({ organisationId: staffOrganisationField, staffMemberId: staffMemberField, day: dayField }, [
			'organisationId',
			'staffMemberId'
		]),
		run: showPersonLeave
	}),
	moduleAction('staff', {
		name: 'set_leave_allowance',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary: "set a person's own holiday allowance for one leave year, with the reason, in place of the pro-rata one; directors only",
		guidance: 'The answer warns when the allowance is under the statutory 5.6 weeks pro rata. Tell the person it says so.',
		inputSchema: objectSchema({ organisationId: staffOrganisationField, staffMemberId: staffMemberField, ...allowanceProperties }, [
			'organisationId',
			'staffMemberId',
			'leaveYearStart',
			'allowanceDays',
			'reason'
		]),
		run: keepAllowance
	}),
	moduleAction('staff', {
		name: 'list_leave_waiting_for_me',
		area: 'staff',
		audience: 'everyone',
		isWrite: false,
		summary: 'list the holiday requests waiting for you to approve or refuse, as a line manager or a director',
		inputSchema: organisationOnly,
		run: showLeaveWaiting
	})
];
