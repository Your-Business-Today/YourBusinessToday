import { describeNetwork } from './describeNetwork';
import { getClient } from '$lib/server/clients/getClient';
import { getPerson } from '$lib/server/people/getPerson';
import { noSuchClient } from './describeClient';
import { noSuchPerson } from './describePerson';
import { objectSchema, readText, textField } from '../actionTypes';
import { readNetwork } from '$lib/server/network/readNetwork';
import { readNetworkGuidance } from './networkGuidance';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const whoseNetwork = 'Give personId for a director, or clientId for a lead or client.';

export const networkActions: McpAction[] = [
	{
		name: 'read_network',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'who a director or a company is connected to, how, and the warmest way in from one of our own people, each step naming its screenshot',
		guidance: readNetworkGuidance,
		inputSchema: objectSchema({
			personId: textField('The director or person, as read_client or list_people gives them'),
			clientId: textField('The lead or client, as list_clients gives it')
		}),
		run: readNetworkOf
	}
];

async function readNetworkOf(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const personId = readText(input, 'personId');
	if (personId !== '') return describePersonNetwork(caller, personId);
	const clientId = readText(input, 'clientId');
	if (clientId === '') return whoseNetwork;
	const client = await getClient(caller.supabase, clientId);
	if (client === null) return noSuchClient;
	const reading = await readNetwork(caller.supabase, { kind: 'lead', id: client.id });
	return describeNetwork(client.name, client.id, reading.connections, reading.route);
}

/** A person's network as read_network and read_person give it. */
export async function describePersonNetwork(caller: McpCaller, personId: string): Promise<string> {
	const person = await getPerson(caller.supabase, personId);
	if (person === null) return noSuchPerson;
	const reading = await readNetwork(caller.supabase, { kind: 'person', id: person.id });
	return describeNetwork(person.name, person.id, reading.connections, reading.route);
}
