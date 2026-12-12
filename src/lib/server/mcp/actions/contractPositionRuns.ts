import { addContractPosition, changeContractPosition, removeContractPosition, startFromStarterPositions, type PositionContext } from '$lib/server/contractPositions/positionCommands';
import { describeContractPositions } from './describeContractPositions';
import { isUuid } from '$lib/data/isUuid';
import { noSuchOrganisation, reachableOrganisation } from '../organisationAccess';
import { readPositionsOf } from '$lib/server/contractPositions/contractPositionStore';
import { readText } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

type Input = Record<string, unknown>;

async function positionContextFor(caller: McpCaller, input: Input): Promise<PositionContext | null> {
	const organisationId = readText(input, 'organisationId');
	if (!isUuid(organisationId)) return null;
	const organisation = await reachableOrganisation(caller, organisationId);
	if (organisation === null) return null;
	return { supabase: caller.supabase, organisationId: organisation.id, accountId: caller.accountId };
}

async function answerWithPositions(context: PositionContext, refusal: string | null, done: string): Promise<string> {
	if (refusal !== null) return `Nothing changed: ${refusal}`;
	const positions = await readPositionsOf(context.supabase, context.organisationId);
	return `${done}\n${describeContractPositions(positions)}`;
}

export async function listPositions(caller: McpCaller, input: Input): Promise<string> {
	const context = await positionContextFor(caller, input);
	if (context === null) return noSuchOrganisation;
	return answerWithPositions(context, null, 'The company’s contract positions:');
}

export async function addPosition(caller: McpCaller, input: Input): Promise<string> {
	const context = await positionContextFor(caller, input);
	if (context === null) return noSuchOrganisation;
	return answerWithPositions(context, await addContractPosition(context, input), 'Added.');
}

export async function changePositionRun(caller: McpCaller, input: Input): Promise<string> {
	const context = await positionContextFor(caller, input);
	if (context === null) return noSuchOrganisation;
	return answerWithPositions(context, await changeContractPosition(context, readText(input, 'positionId'), input), 'Changed.');
}

export async function removePositionRun(caller: McpCaller, input: Input): Promise<string> {
	const context = await positionContextFor(caller, input);
	if (context === null) return noSuchOrganisation;
	return answerWithPositions(context, await removeContractPosition(context, readText(input, 'positionId')), 'Taken off.');
}

export async function useStarterPositions(caller: McpCaller, input: Input): Promise<string> {
	const context = await positionContextFor(caller, input);
	if (context === null) return noSuchOrganisation;
	return answerWithPositions(context, await startFromStarterPositions(context), 'The starter positions are the company’s now, to change as it sees fit.');
}
