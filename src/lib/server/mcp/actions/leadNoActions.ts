import { leadNoDays, leadRefusalFields } from '$lib/data/leadNo/leadNoRules';
import { objectSchema, readText, textField } from '../actionTypes';
import { deleteData, listDue, readOne, recordNo } from './leadNoAnswers';
import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import type { McpAction } from '../actionTypes';

const leadNoGuidance =
	`The first terms promise a lead that does not go ahead that what we read and built is deleted within ${leadNoDays.toDeleteAfterNo} days, ` +
	`with a certificate of deletion. A lead says No by declining its quote, or by telling us (record_lead_no). ${leadNoDays.toChooseAfterRoadmap} ` +
	`days after it first sees its roadmap with no choice counts as a No, and an organisation whose first terms were never accepted is cleared ` +
	`${leadNoDays.toAcceptFirstTerms} days after it opened. Nothing deletes by itself: show the person the certificate, and call delete_lead_data ` +
	'only on their yes. It deletes the organisation, its brain, maps, files and pre-onboarding answers, keeps the company on the register, keeps the certificate and emails it to the lead.';

const clientIdField = textField('The lead, as list_clients gives its id');

export const leadNoActions: McpAction[] = [
	{
		name: 'list_leads_due_for_deletion',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'list every lead whose No has made the deletion of its material due, the earliest due first, each with its certificate of deletion drafted',
		guidance: leadNoGuidance,
		inputSchema: objectSchema({}),
		run: async () => listDue()
	},
	{
		name: 'read_lead_deletion',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: "read where a lead stands on not going ahead: still choosing and when it counts as a No, due for deletion with the certificate drafted, or deleted",
		guidance: leadNoGuidance,
		inputSchema: objectSchema({ clientId: clientIdField }, ['clientId']),
		run: async (_, input) => readOne(readText(input, 'clientId'))
	},
	{
		name: 'record_lead_no',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: `record that a lead told us No, which makes the deletion of its material due within ${leadNoDays.toDeleteAfterNo} days`,
		guidance: leadNoGuidance,
		inputSchema: objectSchema(
			{
				clientId: clientIdField,
				[leadRefusalFields.toldOn]: textField('The day they told us, written as 2026-12-15, not after today'),
				[leadRefusalFields.howTold]: textField('How they told us, such as "phoned Jeremy". Up to 500 characters')
			},
			['clientId', leadRefusalFields.toldOn, leadRefusalFields.howTold]
		),
		run: async (caller, input) => recordNo(caller, input)
	},
	{
		name: 'delete_lead_data',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: sendsEmailFrom(
			emailSenders.yourBusinessToday,
			"delete everything a lead that said No gave us and we built from it, once due, keep its certificate of deletion and email it to the lead: only on a person's yes"
		),
		guidance: leadNoGuidance,
		inputSchema: objectSchema({ clientId: clientIdField }, ['clientId']),
		run: async (caller, input) => deleteData(caller, readText(input, 'clientId'))
	}
];
