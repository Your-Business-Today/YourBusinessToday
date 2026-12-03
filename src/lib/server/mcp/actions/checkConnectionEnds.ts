import { findNamesakes } from '$lib/server/network/networkPeople';
import { getClient } from '$lib/server/clients/getClient';
import { getPerson } from '$lib/server/people/getPerson';
import { noSuchClient } from './describeClient';
import { noSuchPerson } from './describePerson';
import { connectionEndKinds, type ConnectionEnd } from '$lib/data/validateConnectionEnd';
import type { OrganisationNamed } from '$lib/data/validatePositions';
import type { ConnectionsRead } from '$lib/data/validateConnections';
import type { McpCaller } from '../resolveMcpCaller';

/** Why one of the connections' ends cannot be kept as given, or null when every end can. */
export async function refusalForEnds(caller: McpCaller, read: ConnectionsRead): Promise<string | null> {
	const ends = read.connections.flatMap((connection) => [connection.from, connection.to]);
	for (const end of ends) {
		const refusal = await refusalForEnd(caller, end);
		if (refusal !== null) return refusal;
	}
	return null;
}

async function refusalForEnd(caller: McpCaller, end: ConnectionEnd): Promise<string | null> {
	if (end.kind === connectionEndKinds.person) return refusalForPerson(caller, end.personId);
	if (end.kind === connectionEndKinds.organisation) return refusalForOrganisation(caller, end.organisation);
	if (end.kind === connectionEndKinds.newPerson && !end.isConfirmedNew) return namesakeRefusal(caller, end.name);
	return null;
}

async function refusalForPerson(caller: McpCaller, personId: string): Promise<string | null> {
	const person = await getPerson(caller.supabase, personId);
	if (person === null) return noSuchPerson;
	return null;
}

async function refusalForOrganisation(caller: McpCaller, { clientId }: OrganisationNamed): Promise<string | null> {
	if (clientId === null) return null;
	const client = await getClient(caller.supabase, clientId);
	if (client === null) return noSuchClient;
	return null;
}

async function namesakeRefusal(caller: McpCaller, name: string): Promise<string | null> {
	const namesakes = await findNamesakes(caller.supabase, name);
	if (namesakes.length === 0) return null;
	const listed = namesakes.map((namesake) => `person ${namesake.id}`).join(', ');
	return (
		`${name} is already on the People register (${listed}). Nothing was saved. Ask the staff ` +
		'member whether it is the same person: give that personId if it is, or isConfirmedNew true if it is someone else.'
	);
}
