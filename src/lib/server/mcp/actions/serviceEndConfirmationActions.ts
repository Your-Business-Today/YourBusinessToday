import { validateRecordId } from '$lib/data/isUuid';
import { describeServiceEndConfirmation } from '$lib/data/serviceEnding/describeServiceEndConfirmation';
import type { ServiceEndConfirmation } from '$lib/data/serviceEnding/serviceEndConfirmation';
import { getOrganisation } from '$lib/server/organisations/getOrganisation';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readServiceEndConfirmation, findConfirmationsWaiting } from '$lib/server/serviceEnding/serviceEndConfirmations';
import { readServiceEndSendingSwitch, writeServiceEndSendingSwitch } from '$lib/server/serviceEnding/serviceEndSending';
import { sendServiceEndConfirmation } from '$lib/server/serviceEnding/sendServiceEndConfirmation';
import { objectSchema, readText, textField } from '../actionTypes';
import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const confirmationGuidance =
	"When every billing schedule that bills a client organisation has a last date, YBT drafts the client's end-of-service " +
	'confirmation (MSA 13, Schedule 4), every date worked out from its countersigned Schedule 4, or holds it saying why. ' +
	'Show the person the whole email and who it goes to, and send only on their yes. A copy goes to consulting@.';

const confirmationIdField = { confirmationId: textField('The confirmation id, as list_service_end_confirmations gives it') };
const switchField = { isAutomatic: { type: 'boolean', description: 'true to let the daily run send each draft by itself, false for one press each' } };

export const serviceEndConfirmationActions: McpAction[] = [
	{
		name: 'list_service_end_confirmations',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: "list every client's end-of-service confirmation still waiting, held or drafted, with its dates and email, and whether drafts send by themselves",
		guidance: confirmationGuidance,
		inputSchema: objectSchema({}),
		run: async () => listWaiting()
	},
	{
		name: 'send_service_end_confirmation',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: sendsEmailFrom(emailSenders.yourBusinessToday, "email a client its drafted end-of-service confirmation, with a copy to consulting@"),
		guidance: confirmationGuidance,
		inputSchema: objectSchema(confirmationIdField, ['confirmationId']),
		run: async (caller, input) => sendOne(caller, input)
	},
	{
		name: 'set_service_end_confirmation_sending',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'switch whether drafted end-of-service confirmations are sent by the daily run by themselves, or wait for one press each',
		inputSchema: objectSchema(switchField, ['isAutomatic']),
		run: async (caller, input) => moveSwitch(caller, input)
	}
];

async function listWaiting(): Promise<string> {
	const service = supabaseServiceClient();
	const [waiting, sending] = await Promise.all([findConfirmationsWaiting(service), readServiceEndSendingSwitch(service)]);
	const switchSentence = sending.isAutomatic ? 'Drafts are sent by the daily run by themselves.' : 'Drafts wait for one press each.';
	if (waiting.length === 0) return `No end-of-service confirmation is waiting. ${switchSentence}`;
	const described = await Promise.all(waiting.map(describeWithName));
	return `${switchSentence}\n\n${described.join('\n\n---\n\n')}`;
}

async function describeWithName(confirmation: ServiceEndConfirmation): Promise<string> {
	const organisation = await getOrganisation(supabaseServiceClient(), confirmation.organisationId);
	return describeServiceEndConfirmation(confirmation, organisation?.name ?? 'An organisation no longer on the site');
}

async function sendOne(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const confirmationId = readText(input, 'confirmationId');
	const refusal = validateRecordId('confirmationId', confirmationId);
	if (refusal !== null) return refusal;
	const service = supabaseServiceClient();
	const sent = await sendServiceEndConfirmation(service, confirmationId, caller.accountId);
	if (!sent.isSent) return `Not sent. ${sent.reason}`;
	const confirmation = await readServiceEndConfirmation(service, confirmationId);
	return `Sent. ${describeServiceEndConfirmation(confirmation ?? sent.confirmation, 'The client')}`;
}

async function moveSwitch(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const isAutomatic = input.isAutomatic;
	if (typeof isAutomatic !== 'boolean') return 'isAutomatic is true or false.';
	await writeServiceEndSendingSwitch(supabaseServiceClient(), isAutomatic, caller.accountId);
	if (isAutomatic) return "Switched on: each drafted end-of-service confirmation is sent by the next morning's run.";
	return 'Switched off: each drafted end-of-service confirmation waits for one press.';
}
