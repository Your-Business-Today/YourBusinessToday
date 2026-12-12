import { objectSchema, textField, type McpAction } from '../actionTypes';
import { moduleAction } from '../organisationModuleGate';
import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import { askForLeave, callOffLeave, giveLeaveDecision, takeBackLeave } from './leaveRuns';
import { askedLeaveProperties, leaveReasonField, leaveRequestField } from './leaveSchemas';
import { staffMemberField, staffOrganisationField } from './staffSchemas';

const sender = emailSenders.yourBusinessToday;
const outcomeSchema = objectSchema({ organisationId: staffOrganisationField, leaveRequestId: leaveRequestField, reason: leaveReasonField }, [
	'organisationId',
	'leaveRequestId'
]);

export const leaveRequestActions: McpAction[] = [
	moduleAction('staff', {
		name: 'request_leave',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary: sendsEmailFrom(sender, 'ask for days off for yourself, or for someone as a director, emailing whoever approves it'),
		guidance: 'Only their working days count, bank holidays skipped. A request over what they have left, or clashing with one they have, is refused.',
		inputSchema: objectSchema({ organisationId: staffOrganisationField, staffMemberId: staffMemberField, ...askedLeaveProperties }, [
			'organisationId',
			'staffMemberId',
			'firstDay',
			'lastDay'
		]),
		run: askForLeave
	}),
	moduleAction('staff', {
		name: 'decide_leave',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary: sendsEmailFrom(sender, 'approve or refuse a holiday request waiting for you, as their line manager or a director, emailing the person'),
		inputSchema: objectSchema(
			{
				organisationId: staffOrganisationField,
				leaveRequestId: leaveRequestField,
				decision: textField('approved or refused'),
				reason: leaveReasonField
			},
			['organisationId', 'leaveRequestId', 'decision']
		),
		run: giveLeaveDecision
	}),
	moduleAction('staff', {
		name: 'withdraw_leave',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary: sendsEmailFrom(sender, 'withdraw your own holiday request before its first day, emailing whoever approves it'),
		inputSchema: outcomeSchema,
		run: takeBackLeave
	}),
	moduleAction('staff', {
		name: 'cancel_leave',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary: sendsEmailFrom(sender, "cancel someone's holiday before its first day, as their line manager or a director, emailing the person"),
		inputSchema: outcomeSchema,
		run: callOffLeave
	})
];
