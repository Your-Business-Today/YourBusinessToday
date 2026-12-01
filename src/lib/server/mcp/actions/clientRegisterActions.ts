import { clientStageLabels, clientStageOrder, parseClientStage, validateClientStage } from '$lib/data/clientLifecycle';
import { createClient } from '$lib/server/clients/createClient';
import { describeClientList, noSuchClient } from './describeClient';
import { validateRecordId } from '$lib/data/isUuid';
import { getClient } from '$lib/server/clients/getClient';
import { listClientsKeptBy } from '$lib/server/clients/listClients';
import { moveClientStage } from '$lib/server/clients/moveClientStage';
import { describeWebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';
import { refuseUnapprovedMove } from '$lib/server/clients/prospectApprovers';
import { describeApprovalsOf } from '$lib/server/clients/describeApprovalsOf';
import { resolveSalesperson } from '$lib/server/salesPeople/resolveSalesperson';
import { salesNotSwitchedOn, salesOrganisationField, salesOrganisationOf } from './salesOrganisation';
import { broughtInByField, notOneStaffMember } from './salesLeaderboardActions';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const stageField = textField(`The stage to move to: ${clientStageOrder.join(', ')}`);

export const clientRegisterActions: McpAction[] = [
	{
		name: 'list_clients',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'every record on one organisation\'s sales register, Your Business Today\'s own unless another is named, with their stage, named contact and open requests',
		inputSchema: objectSchema({ organisationId: salesOrganisationField }),
		run: async (caller, input) => listRegister(caller, input)
	},
	{
		name: 'create_client',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'put a new company on an organisation\'s register as a lead, Your Business Today\'s own unless another is named',
		inputSchema: objectSchema(
			{
				organisationId: salesOrganisationField,
				name: textField('The company name'),
				website: textField('Their website, if you have it'),
				broughtInBy: broughtInByField
			},
			['name']
		),
		run: async (caller, input) => addClientToRegister(caller, input)
	},
	{
		name: 'move_client_stage',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'move a client to another stage of the lifecycle',
		guidance:
			'The register is only worth reading if it tells the truth, so move a client the day the ' +
			'relationship changes, including to dormant or lost. Every move is written into that ' +
			'client history under your name. Moving a lead to prospect approves it as worth serving: where ' +
			'the organisation names approvers, only they may make that move.',
		inputSchema: objectSchema(
			{ clientId: textField('The client id, as given by list_clients'), stage: stageField },
			['clientId', 'stage']
		),
		run: async (caller, input) => moveToStage(caller, input)
	}
];

async function listRegister(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await salesOrganisationOf(caller, input);
	if (organisation === null) return salesNotSwitchedOn;
	const clients = await listClientsKeptBy(caller.supabase, organisation.id, clientStageOrder);
	return describeClientList(clients, await describeApprovalsOf(caller.supabase, clients));
}

async function addClientToRegister(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const name = readText(input, 'name');
	if (name === '') return 'A company needs a name before it can go on the register.';
	const organisation = await salesOrganisationOf(caller, input);
	if (organisation === null) return salesNotSwitchedOn;
	const owner = await resolveSalesperson(caller.supabase, organisation.id, readText(input, 'broughtInBy'), caller.accountId);
	if (owner === null) return notOneStaffMember;
	const seed = { name, website: readText(input, 'website'), ownerId: owner.id, keptByOrganisationId: organisation.id };
	const clientId = await createClient(caller.supabase, seed, caller.accountId);
	return `${name} is on ${organisation.name}'s register as a lead, brought in by ${owner.name} — id ${clientId}.`;
}

async function moveToStage(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const clientId = readText(input, 'clientId');
	const requestedStage = readText(input, 'stage');
	const refusal = validateClientStage(requestedStage) ?? validateRecordId('clientId', clientId);
	if (refusal !== null) return refusal;
	const client = await getClient(caller.supabase, clientId);
	if (client === null) return noSuchClient;
	const stage = parseClientStage(requestedStage);
	const approvalRefusal = await refuseUnapprovedMove(caller.supabase, client, stage, caller.accountId);
	if (approvalRefusal !== null) return approvalRefusal;
	const check = await moveClientStage(caller.supabase, client, stage, caller.accountId);
	const checkLine = check === null ? '' : `\n${describeWebsiteCheck(check)}`;
	return `${client.name} is now at ${clientStageLabels[stage]}.${checkLine}`;
}
