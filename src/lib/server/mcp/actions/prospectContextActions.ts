import { addFirmText } from '$lib/server/prospectContext/addFirmContext';
import { connectionHows } from '$lib/data/networkConnectionRules';
import { contextLimits } from '$lib/data/prospectContext/contextRules';
import { fileHeldUploadOnFirm } from '$lib/server/prospectContext/fileHeldUploadOnFirm';
import { isUuid } from '$lib/data/isUuid';
import { findArrivedUpload } from './findArrivedUpload';
import { markContextRead } from '$lib/server/prospectContext/contextWriter';
import { noCaptureToFile } from './describeCaptures';
import { objectSchema, readText, readTextList, textField } from '../actionTypes';
import { pickedFirmAsked } from '$lib/server/prospectContext/pickedFirmAsked';
import { saveHandConnection } from '$lib/server/network/saveHandConnection';
import { validateHandConnection } from '$lib/data/validateHandConnection';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const companyNumberField = textField('The firm’s company number, as read_pipeline gives it');
const contextIdsNotAList = 'contextIds is a list of the ids read_pipeline gives, or left out for every item not read yet. Nothing was marked.';

/** The Add anything box and the hand-typed connection through the connector, through the same server functions as the site. */
export const prospectContextActions: McpAction[] = [
	{
		name: 'add_prospect_context',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'keep a link, a note or a file from the upload box on a picked firm, as its Add anything box does; a link is kept as a link and never fetched',
		guidance: 'Give text for a link or a note, or uploadId (with text saying what the file shows, if you like) for a file. It shows on the firm’s card at once, marked not read.',
		inputSchema: objectSchema(
			{ companyNumber: companyNumberField, text: textField(`A link or a note, at most ${contextLimits.longestBody} characters`), uploadId: textField('A held upload’s id, as list_held_uploads gives it') },
			['companyNumber']
		),
		run: async (caller, input) => addContext(caller, input)
	},
	{
		name: 'mark_prospect_context_read',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'mark what was added to a firm as read, once what it says is filed on the right person and the findings',
		guidance: 'Run after taking in what read_pipeline lists as not read yet, so the next run and the next copied prompt know what is new.',
		inputSchema: objectSchema({ companyNumber: companyNumberField, contextIds: { type: 'array', items: { type: 'string' }, description: 'Only these items; left out, every item not read yet' } }, ['companyNumber']),
		run: async (caller, input) => markRead(caller, input)
	},
	{
		name: 'add_person_connection',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'keep who a person knows, how and since when, as typed in by hand on their page with no screenshot behind it',
		guidance: 'Give otherPersonId for someone on the People register, or otherName to find the one person of that name or add them. It counts in read_network at once.',
		inputSchema: objectSchema(
			{
				personId: textField('The person who knows them, as list_people gives it'),
				otherPersonId: textField('Who they know, as list_people gives it'),
				otherName: textField('Who they know, by their full name, when otherPersonId is left out'),
				how: { type: 'string', enum: connectionHows, description: 'How they know each other' },
				since: textField('Since when, as YYYY-MM or YYYY, if known')
			},
			['personId', 'how']
		),
		run: async (caller, input) => addConnection(caller, input)
	}
];

async function addContext(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const companyNumber = readText(input, 'companyNumber');
	const text = readText(input, 'text');
	if (readText(input, 'uploadId') === '') {
		const added = await addFirmText(caller.supabase, companyNumber, text, caller.accountId);
		return typeof added === 'string' ? added : `Kept the ${added.kind} on ${companyNumber}.`;
	}
	const upload = await findArrivedUpload(caller, input);
	if (upload === null) return noCaptureToFile;
	const refusal = await fileHeldUploadOnFirm(caller.supabase, companyNumber, upload, text);
	return refusal ?? `Kept ${upload.filename} on ${companyNumber}.`;
}

async function markRead(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const firm = await pickedFirmAsked(caller.supabase, readText(input, 'companyNumber'));
	if (typeof firm === 'string') return firm;
	const isNamed = input.contextIds !== undefined;
	const ids = isNamed ? readTextList(input, 'contextIds') : null;
	const isEachAnId = ids === null || ids.every(isUuid);
	if ((isNamed && ids === null) || !isEachAnId) return contextIdsNotAList;
	const marked = await markContextRead(caller.supabase, firm.companyNumber, ids);
	return `${marked} item(s) marked read on ${firm.companyNumber}.`;
}

async function addConnection(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const connection = validateHandConnection(input);
	if (typeof connection === 'string') return connection;
	const refusal = await saveHandConnection(caller.supabase, connection, caller.accountId);
	return refusal ?? 'Connection saved. It counts in read_network now.';
}
