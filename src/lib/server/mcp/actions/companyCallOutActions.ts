import { formatUkDateTime } from '$lib/data/britishDate';
import { standingWords, type CallOut } from '$lib/data/phoneLines/callOuts/callOut';
import { callOutMoveFields, callOutSteps } from '$lib/data/phoneLines/callOuts/callOutMove';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { engineersTextedAbout, latestCallOutsOf } from '$lib/server/phoneLines/callOuts/callOutRecord';
import { moveCallOutOn } from '$lib/server/phoneLines/callOuts/moveCallOutOn';
import { objectSchema, readText, textField, type McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import { companyReadBy } from './companyCallActions';
import { organisationIdField } from './organisationDetailsFields';

const callOutGuidance =
	"A call-out is kept when the voice agent takes one on a call-out line set to text its callers. Each engineer the line rings first is texted a link to accept it; accepting texts the caller who is coming, and another engineer accepting takes it over. " +
	'A finished call-out may bring the caller a review text the next day, if they agreed to it on the call and have no complaint. A step is taken only on the word of the engineer it names.';

function describeCallOut(callOut: CallOut): string {
	const message = callOut.message === '' ? 'Its details are no longer kept.' : callOut.message;
	return `- ${formatUkDateTime(callOut.takenAt)}: ${standingWords(callOut)} ${message} (callOutId ${callOut.id})`;
}

async function answerLatestCallOuts(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const callOuts = await latestCallOutsOf(caller.supabase, organisation.id);
	if (callOuts.length === 0) return `No call-out is kept for ${organisation.name}.`;
	return [`${organisation.name}'s latest call-outs, newest first:`, ...callOuts.map(describeCallOut)].join('\n');
}

async function moveCallOut(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const callOuts = await latestCallOutsOf(caller.supabase, organisation.id);
	const callOut = callOuts.find(({ id }) => id === readText(input, 'callOutId'));
	if (callOut === undefined) return 'No such call-out is among the latest. read_company_call_outs lists them with their callOutId.';
	const service = supabaseServiceClient();
	const engineers = await engineersTextedAbout(service, callOut.id);
	const engineer = engineers.find(({ name }) => name === readText(input, 'engineerName'));
	if (engineer === undefined) return `The engineer must be one texted about it: ${engineers.map(({ name }) => name).join(', ')}.`;
	const given = { step: readText(input, callOutMoveFields.step), hasComplaint: readText(input, callOutMoveFields.hasComplaint) };
	const moved = await moveCallOutOn(service, callOut, engineer, given);
	return typeof moved === 'string' ? moved : moved.message;
}

export const companyCallOutActions: McpAction[] = [
	{
		name: 'read_company_call_outs',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "a company's latest call-outs, newest first: the voice agent's message, who accepted each and whether it is finished or cancelled",
		guidance: callOutGuidance,
		inputSchema: objectSchema({ organisationId: organisationIdField }, ['organisationId']),
		run: answerLatestCallOuts
	},
	{
		name: 'move_company_call_out',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: 'accept, finish or cancel a call-out for an engineer who was texted about it; accepting TEXTS THE CALLER who is coming',
		guidance: callOutGuidance,
		inputSchema: objectSchema(
			{
				organisationId: organisationIdField,
				callOutId: textField('The callOutId read_company_call_outs gives'),
				engineerName: textField('The engineer taking the step, by the full name held on the line'),
				[callOutMoveFields.step]: { type: 'string', enum: callOutSteps, description: 'What the engineer does with the call-out' },
				[callOutMoveFields.hasComplaint]: { type: 'boolean', description: 'On finishing, whether the caller has a complaint, so that no review is asked for; left out, they have none' }
			},
			['organisationId', 'callOutId', 'engineerName', callOutMoveFields.step]
		),
		run: moveCallOut
	}
];
