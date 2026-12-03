import { findCapture } from '$lib/server/captures/getCaptures';
import { matchNetworkPeople } from './matchNetworkPeople';
import { matchNetworkPeopleGuidance, recordConnectionsGuidance } from './connectionGuidance';
import { matchNetworkPeopleSchema, recordConnectionsSchema } from './connectionSchema';
import { refusalForEnds } from './checkConnectionEnds';
import { saveConnections } from '$lib/server/network/saveConnections';
import { validateConnections } from '$lib/data/validateConnections';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

export const noSuchCapture = 'No capture has that id. list_captures lists a person’s or a lead’s.';

export const connectionActions: McpAction[] = [
	{
		name: 'match_network_people',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'say, for each person a screenshot names, who on the People register they could be, or that they are new',
		guidance: matchNetworkPeopleGuidance,
		inputSchema: matchNetworkPeopleSchema,
		run: matchNetworkPeople
	},
	{
		name: 'record_connections',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'save who is connected to whom, how and since when, from a screenshot kept as a capture',
		guidance: recordConnectionsGuidance,
		inputSchema: recordConnectionsSchema,
		run: recordConnections
	}
];

async function recordConnections(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const read = validateConnections(input);
	if (typeof read === 'string') return read;
	const capture = await findCapture(caller.supabase, read.captureId);
	if (capture === null) return noSuchCapture;
	const refusal = await refusalForEnds(caller, read);
	if (refusal !== null) return refusal;
	await saveConnections(caller.supabase, caller.accountId, read);
	const { connections } = read;
	return `${connections.length} connection(s) saved from ${capture.filename}, each naming the capture.`;
}
