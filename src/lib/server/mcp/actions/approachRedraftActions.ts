import { approachTextProperties, approachTextRequired, paragraphFindingsNotAList, emailFieldsSent } from './approachTextInput';
import { describeRedraftAsks } from '$lib/data/approaches/describeRedraftAsks';
import { objectSchema, readText, textField } from '../actionTypes';
import { readApproachRedraft } from '$lib/server/approaches/validateApproachRedraft';
import { readOpenBatch } from '$lib/server/approaches/approachBatchWriter';
import { readRedraftAsks } from '$lib/server/approaches/approachRedraftWriter';
import { redraftApproach } from '$lib/server/approaches/redraftApproach';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** A reviewer's Rerun, and the redraft a Claude writes for it or for a prompt copied from the Approaches page. */
export const approachRedraftActions: McpAction[] = [
	{
		name: 'list_approaches_to_redraft',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'the drafts in the open approach batch a reviewer pressed Rerun on, each with its id, firm, current wording and what the reviewer asked to change',
		guidance: 'Run with the scheduled drafting. Redraft each one listed with redraft_prospect_approach, from its firm’s research, written as draft_prospect_approach says.',
		inputSchema: objectSchema({}),
		run: async (caller) => listAsks(caller)
	},
	{
		name: 'redraft_prospect_approach',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary:
			'replace the subject and body of one draft approach still in the open batch, written from its firm’s five research findings, ' +
			'clearing any Rerun asked of it; refused until all five are kept; it sends nothing',
		guidance:
			'read_prospect_research for the firm first, and keep any finding still missing with save_prospect_finding. Then write the ' +
			'new email from the findings as draft_prospect_approach’s guidance says, taking in what the reviewer asked for, and name ' +
			'the finding each paragraph used. The draft keeps its place in the open batch and still waits for review.',
		inputSchema: objectSchema(
			{
				approachId: textField('The draft’s id, as list_approaches_to_redraft or the prompt copied from the Approaches page gives it'),
				...approachTextProperties
			},
			['approachId', ...approachTextRequired]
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
	const fields = emailFieldsSent(input);
	if (fields === null) return paragraphFindingsNotAList;
	const wording = readApproachRedraft(readText(input, 'approachId'), fields);
	if (typeof wording === 'string') return wording;
	const refusal = await redraftApproach(caller.supabase, wording, caller.accountId);
	if (refusal !== null) return refusal;
	return 'Redrafted in the open batch. It still waits for review on the Approaches page; nothing was sent.';
}
