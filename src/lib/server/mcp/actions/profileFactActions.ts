import { findCapture } from '$lib/server/captures/getCaptures';
import { getClient } from '$lib/server/clients/getClient';
import { getPerson } from '$lib/server/people/getPerson';
import { noSuchClient } from './describeClient';
import { noSuchPerson } from './describePerson';
import { profileFactsSchema } from './profileFactSchema';
import { saveProfileFacts } from '$lib/server/network/saveProfileFacts';
import { saveProfileFactsGuidance } from './profileFactGuidance';
import { validateProfileFacts, type ProfileFactsRead } from '$lib/data/validateProfileFacts';
import type { PositionRead } from '$lib/data/validatePositions';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

export const captureNotOfPerson =
	'No capture with that id is kept on that person. record_capture keeps the screenshot on them first; list_captures lists theirs.';

export const profileFactActions: McpAction[] = [
	{
		name: 'save_profile_facts',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'save what you read from a screenshot of someone’s profile — headline, location, about, career and credentials — each pointing at the capture',
		guidance: saveProfileFactsGuidance,
		inputSchema: profileFactsSchema,
		run: saveFactsFromCapture
	}
];

async function saveFactsFromCapture(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const facts = validateProfileFacts(input);
	if (typeof facts === 'string') return facts;
	const person = await getPerson(caller.supabase, facts.personId);
	if (person === null) return noSuchPerson;
	const capture = await findCapture(caller.supabase, facts.captureId);
	if (capture === null || capture.personId !== person.id) return captureNotOfPerson;
	if (!(await everyLeadIsKnown(caller, facts))) return noSuchClient;
	await saveProfileFacts(caller.supabase, facts);
	const { positions, credentials } = facts;
	const counts = `${positions.length} position(s) and ${credentials.length} credential(s)`;
	return `${person.name}'s profile is saved from ${capture.filename}: ${counts}, each naming the capture.`;
}

function leadOfPosition(position: PositionRead): string[] {
	const { clientId } = position.organisation;
	return clientId === null ? [] : [clientId];
}

async function everyLeadIsKnown(caller: McpCaller, facts: ProfileFactsRead): Promise<boolean> {
	const clientIds = new Set(facts.positions.flatMap(leadOfPosition));
	const clients = await Promise.all([...clientIds].map((clientId) => getClient(caller.supabase, clientId)));
	return clients.every((client) => client !== null);
}
