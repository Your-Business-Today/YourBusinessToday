import { describeCaptures } from './describeCaptures';
import { getCaptures, type CaptureSubject } from '$lib/server/captures/getCaptures';
import { getClient } from '$lib/server/clients/getClient';
import { getPerson } from '$lib/server/people/getPerson';
import { listCapturesGuidance, recordCaptureGuidance } from './captureGuidance';
import { noSuchClient } from './describeClient';
import { noSuchPerson } from './describePerson';
import { captureLimits, capturePageKinds, captureRefusals } from '$lib/data/captureRules';
import { objectSchema, readText, textField } from '../actionTypes';
import { recordCapture } from './recordCapture';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const personIdField = textField('The person the screenshot is about, as list_people and read_client give it');
const clientIdField = textField('The lead or client the screenshot is about, as list_clients gives it');

const recordCaptureSchema = objectSchema(
	{
		uploadId: textField('The held upload’s id, as list_held_uploads gives it'),
		personId: personIdField,
		clientId: clientIdField,
		pageKind: { type: 'string', enum: capturePageKinds, description: 'What kind of page the screenshot shows' },
		pageAddress: textField(`The page's address where the screenshot shows it, at most ${captureLimits.longestPageAddress} characters`),
		whatItShows: textField(`One line on what the screenshot shows, at most ${captureLimits.longestWhatItShows} characters`)
	},
	['uploadId', 'pageKind', 'whatItShows']
);

export const captureActions: McpAction[] = [
	{
		name: 'record_capture',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'keep a screenshot from the chat’s upload box on the person or lead it is about, saying what page it shows',
		guidance: recordCaptureGuidance,
		inputSchema: recordCaptureSchema,
		run: recordCapture
	},
	{
		name: 'list_captures',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'list the screenshots kept on a person or a lead, with who supplied each and when',
		guidance: listCapturesGuidance,
		inputSchema: objectSchema({ personId: personIdField, clientId: clientIdField }),
		run: listCaptures
	}
];

async function listCaptures(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const personId = readText(input, 'personId');
	if (personId !== '') return listPersonCaptures(caller, personId);
	const clientId = readText(input, 'clientId');
	if (clientId === '') return captureRefusals.whoItIsAbout;
	const client = await getClient(caller.supabase, clientId);
	if (client === null) return noSuchClient;
	return describeCaptures(client.name, await getCaptures(caller.supabase, { column: 'client_id', id: client.id }));
}

async function listPersonCaptures(caller: McpCaller, personId: string): Promise<string> {
	const person = await getPerson(caller.supabase, personId);
	if (person === null) return noSuchPerson;
	const subject: CaptureSubject = { column: 'person_id', id: person.id };
	return describeCaptures(person.name, await getCaptures(caller.supabase, subject));
}
