import { validateRecordId } from '$lib/data/isUuid';
import { describeExitSteps } from '$lib/data/serviceEnding/describeExitSteps';
import { exitStepOrder, isExitStepKind } from '$lib/data/serviceEnding/exitSteps';
import type { ServiceEndConfirmation } from '$lib/data/serviceEnding/serviceEndConfirmation';
import { ukClockAt } from '$lib/data/ukClock';
import { getOrganisation } from '$lib/server/organisations/getOrganisation';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readExitStepsOf } from '$lib/server/serviceEnding/exitSteps/exitSteps';
import { takeExitStep } from '$lib/server/serviceEnding/exitSteps/takeExitStep';
import { findConfirmationsSent } from '$lib/server/serviceEnding/serviceEndConfirmations';
import { objectSchema, readText, textField } from '../actionTypes';
import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const exitGuidance =
	"After a client is sent its end-of-service confirmation, its exit follows on the dates it was given: export_reminder emails " +
	'it 10 days before the self-service export closes; accounts_closed takes its people off the organisation on the close date; ' +
	'final_export records the final export delivered and emails where to find it (say where in detail); data_deleted records the ' +
	"data deleted, only after the deletion date and once a person has deleted it, and emails the certificate of deletion (say what " +
	'was deleted in detail). Nothing here deletes data. Show the person who it goes to and what it says, and take a step only on their yes.';

export const serviceEndStepActions: McpAction[] = [
	{
		name: 'list_client_exits',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: "list every client exit under way: each sent end-of-service confirmation's steps, when each falls due and which are done",
		guidance: exitGuidance,
		inputSchema: objectSchema({}),
		run: async () => listExits()
	},
	{
		name: 'take_service_end_step',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: sendsEmailFrom(emailSenders.yourBusinessToday, "take the next step of a client's exit: the export reminder, the final export, the certificate of deletion, or closing its portal accounts"),
		guidance: exitGuidance,
		inputSchema: objectSchema(
			{
				confirmationId: textField('The confirmation id, as list_client_exits gives it'),
				kind: { type: 'string', enum: exitStepOrder, description: 'Which step to take' },
				detail: textField('For final_export, where the client finds it; for data_deleted, what was deleted. Up to 1000 characters')
			},
			['confirmationId', 'kind']
		),
		run: async (caller, input) => takeStep(caller, input)
	}
];

async function listExits(): Promise<string> {
	const service = supabaseServiceClient();
	const confirmations = await findConfirmationsSent(service);
	if (confirmations.length === 0) return 'No client exit is under way.';
	const steps = await readExitStepsOf(service, confirmations.map((confirmation) => confirmation.id));
	const described = await Promise.all(confirmations.map(async (confirmation) => describeExit(confirmation, describeExitSteps(confirmation, steps))));
	return described.join('\n\n');
}

async function describeExit(confirmation: ServiceEndConfirmation, lines: string[]): Promise<string> {
	const organisation = await getOrganisation(supabaseServiceClient(), confirmation.organisationId);
	const heading = `${organisation?.name ?? 'An organisation no longer on the site'} (confirmation ${confirmation.id}):`;
	return [heading, ...lines.map((line) => `- ${line}`)].join('\n');
}

async function takeStep(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const confirmationId = readText(input, 'confirmationId');
	const idRefusal = validateRecordId('confirmationId', confirmationId);
	if (idRefusal !== null) return idRefusal;
	const kind = readText(input, 'kind');
	if (!isExitStepKind(kind)) return `kind is one of ${exitStepOrder.join(', ')}.`;
	const order = { confirmationId, kind, detail: readText(input, 'detail'), takenBy: caller.accountId, today: ukClockAt(new Date()).date };
	const taking = await takeExitStep(supabaseServiceClient(), order);
	if (!taking.isTaken) return `Not done. ${taking.reason}`;
	const emailed = taking.step.email === null ? '' : ` Emailed ${taking.step.recipientEmail}, copied to consulting@: ${taking.step.email.subject}.`;
	return `Done on ${taking.step.doneOn}.${emailed} ${taking.step.detail}`.trim();
}
