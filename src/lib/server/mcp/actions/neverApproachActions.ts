import { exportPersonNetwork } from '$lib/server/network/exportPersonNetwork';
import { forgetPersonNetwork } from '$lib/server/network/forgetPersonNetwork';
import { getPerson } from '$lib/server/people/getPerson';
import { exportPersonNetworkGuidance, forgetPersonNetworkGuidance } from './neverApproachGuidance';
import { neverApproachReasonLabels, neverApproachReasonRefusal, neverApproachReasons, parseNeverApproachReason } from '$lib/data/neverApproachRules';
import { noSuchPerson } from './describePerson';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const personIdField = textField('The person, as read_person or list_people gives them');
const jsonIndent = 2;

export const neverApproachActions: McpAction[] = [
	{
		name: 'export_person_network',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'everything the prospect network holds about a person, each fact with the screenshot it came from and when',
		guidance: exportPersonNetworkGuidance,
		inputSchema: objectSchema({ personId: personIdField }, ['personId']),
		run: exportOf
	},
	{
		name: 'forget_person_network',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'delete everything the prospect network holds about a person, keeping only that they must never be approached',
		guidance: forgetPersonNetworkGuidance,
		inputSchema: objectSchema(
			{ personId: personIdField, reason: { type: 'string', enum: neverApproachReasons, description: 'Why: they asked us to delete it, or they said no' } },
			['personId', 'reason']
		),
		run: forget
	}
];

async function exportOf(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const person = await getPerson(caller.supabase, readText(input, 'personId'));
	if (person === null) return noSuchPerson;
	const held = await exportPersonNetwork(caller.supabase, person);
	return `Everything the prospect network holds about ${person.name}:\n${JSON.stringify(held, null, jsonIndent)}`;
}

async function forget(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const reason = parseNeverApproachReason(input.reason);
	if (reason === null) return neverApproachReasonRefusal;
	const person = await getPerson(caller.supabase, readText(input, 'personId'));
	if (person === null) return noSuchPerson;
	const forgotten = await forgetPersonNetwork(caller.supabase, person.id, reason);
	const counts = `${forgotten.captures} screenshot(s), ${forgotten.positions} position(s), ${forgotten.credentials} credential(s) and ${forgotten.connections} connection(s)`;
	return `Deleted ${counts} held about ${person.name}. They are marked never to be approached: they ${neverApproachReasonLabels[reason]}.`;
}
