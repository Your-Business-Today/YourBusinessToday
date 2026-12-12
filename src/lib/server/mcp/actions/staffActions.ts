import { objectSchema, textField, type McpAction } from '../actionTypes';
import { moduleAction } from '../organisationModuleGate';
import { addToRegister, saveStaffRecord, listStaff, showStaffRecord } from './staffRuns';
import { requiredStaffDetails, staffDetailProperties, staffMemberField, staffOrganisationField } from './staffSchemas';

const organisationOnly = objectSchema({ organisationId: staffOrganisationField }, ['organisationId']);
const onePerson = objectSchema({ organisationId: staffOrganisationField, staffMemberId: staffMemberField }, ['organisationId', 'staffMemberId']);
const loginField = textField("Their login, as read_organisation gives the person's id, where they have one; linked once and never moved");
const wholeRecord = 'The whole record is given each time and kept as a new version, so the history is the audit trail.';

export const staffActions: McpAction[] = [
	moduleAction('staff', {
		name: 'list_staff',
		area: 'staff',
		audience: 'everyone',
		isWrite: false,
		summary:
			"list the people on an organisation's staff register that you may read: yourself, those you line manage, or everyone if you are a director",
		inputSchema: organisationOnly,
		run: listStaff
	}),
	moduleAction('staff', {
		name: 'read_staff_member',
		area: 'staff',
		audience: 'everyone',
		isWrite: false,
		summary:
			"read one person's staff record in full: role, dates, line manager, working pattern, emergency contact, right to work, documents and every change",
		inputSchema: onePerson,
		run: showStaffRecord
	}),
	moduleAction('staff', {
		name: 'add_staff_member',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary: "put someone on an organisation's staff register, with or without a login; directors only",
		guidance: wholeRecord,
		inputSchema: objectSchema(
			{
				organisationId: staffOrganisationField,
				accountId: loginField,
				...staffDetailProperties
			},
			['organisationId', ...requiredStaffDetails]
		),
		run: addToRegister
	}),
	moduleAction('staff', {
		name: 'change_staff_record',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary: "save a person's staff record as it now stands, such as a new role, manager or leaving date; directors only",
		guidance: `${wholeRecord} Read it with read_staff_member first and give back every field, changed or not. A leaver is given a leavingDate, never removed.`,
		inputSchema: objectSchema(
			{
				organisationId: staffOrganisationField,
				staffMemberId: staffMemberField,
				accountId: loginField,
				...staffDetailProperties
			},
			['organisationId', 'staffMemberId', ...requiredStaffDetails]
		),
		run: saveStaffRecord
	})
];
