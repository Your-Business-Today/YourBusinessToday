import { approachLimits } from '$lib/data/approaches/approachRules';
import { describeRedraftAsks } from '$lib/data/approaches/describeRedraftAsks';
import { objectSchema, readText, textField } from '../actionTypes';
import { readApproachRedraft } from '$lib/server/approaches/validateApproachRedraft';
import { readOpenBatch } from '$lib/server/approaches/approachBatchWriter';
import { readRedraftAsks, replaceDraftWording } from '$lib/server/approaches/approachRedraftWriter';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const notInOpenBatch = 'That email is not a draft in the open batch any more: it was sent, taken out or its batch reviewed. Nothing was changed.';

/** A reviewer's Rerun, and the redraft a Claude writes for it or for a prompt copied from the Approaches page. */
export const approachRedraftActions: McpAction[] = [
	{
		name: 'list_approaches_to_redraft',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'the drafts in the open approach batch a reviewer pressed Rerun on, each with its id, firm, current wording and what the reviewer asked to change',
		guidance: 'Run with the scheduled drafting. Redraft each one listed with redraft_prospect_approach, written as draft_prospect_approach says.',
		inputSchema: objectSchema({}),
		run: async (caller) => listAsks(caller)
	},
	{
		name: 'redraft_prospect_approach',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'replace the subject and body of one draft approach still in the open batch, clearing any Rerun asked of it; it sends nothing',
		guidance:
			'Write the new email as draft_prospect_approach’s guidance says, taking in what the reviewer asked for. The draft keeps its ' +
			'place in the open batch and still waits for review.',
		inputSchema: objectSchema(
			{
				approachId: textField('The draft’s id, as list_approaches_to_redraft or the prompt copied from the Approaches page gives it'),
				subject: textField(`The new subject line, at most ${approachLimits.longestSubject} characters`),
				body: textField(`The new words as plain text, a blank line between paragraphs, at most ${approachLimits.longestBody} characters`)
			},
			['approachId', 'subject', 'body']
		),
		run: async (caller, input) => redraft(caller, input)
	}
];

async function listAsks(caller: McpCaller): Promise<string> {
	const open = await readOpenBatch(caller.supabase);
	if (open === null) return describeRedraftAsks([]);
	return describeRedraftAsks(await readRedraftAsks(caller.supabase, open.id));
}

async function redraft(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const wording = readApproachRedraft(readText(input, 'approachId'), readText(input, 'subject'), readText(input, 'body'));
	if (typeof wording === 'string') return wording;
	const open = await readOpenBatch(caller.supabase);
	const isReplaced = open !== null && (await replaceDraftWording(caller.supabase, wording, open.id, caller.accountId));
	if (!isReplaced) return notInOpenBatch;
	return 'Redrafted in the open batch. It still waits for review on the Approaches page; nothing was sent.';
}
