import { describeFirmCardText, describePipelineView } from '$lib/data/pipeline/describePipeline';
import { describeRoute } from './describeNetwork';
import { describeSendsLeft } from '$lib/data/approaches/describeDailyLimit';
import { isPipelineStage, openingStage, shownStages } from '$lib/data/pipeline/pipelineStages';
import { googleSearchesOf } from '$lib/data/pipeline/googleSearches';
import { objectSchema, readText, textField } from '../actionTypes';
import { findFirmCard } from '$lib/server/pipeline/findFirmCard';
import { readPipeline } from '$lib/server/pipeline/readPipeline';
import { readTodaysSending } from '$lib/server/approaches/readTodaysSending';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const stageRefusal = `stage is one of ${[...shownStages, 'skipped'].join(', ')}, or left out for ${openingStage}. Nothing was read.`;

/** The Pipeline page through the connector: the same firms, stages and counts, and one firm's card in full. */
export const pipelineActions: McpAction[] = [
	{
		name: 'read_pipeline',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary:
			'the sales Pipeline as its page shows it: every picked firm counted by stage (researching, ready to send, sent, replied, ' +
			'meeting booked) with how many sends are left today, the firms at one stage, or, with companyNumber, one firm’s card in full: its findings, the warmest way in and its email',
		guidance: 'Read it before working the pipeline. The same server reading is behind the page at /clients/pipeline.',
		inputSchema: objectSchema({
			stage: { type: 'string', enum: [...shownStages, 'skipped'], description: `The stage to list, ${openingStage} when left out` },
			companyNumber: textField('One firm’s company number, for its card in full instead of a list')
		}),
		run: async (caller, input) => readPipelineAnswer(caller, input)
	}
];

async function readPipelineAnswer(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const companyNumber = readText(input, 'companyNumber');
	if (companyNumber !== '') return readCard(caller, companyNumber);
	const stage = readText(input, 'stage') || openingStage;
	if (!isPipelineStage(stage)) return stageRefusal;
	const [view, sending] = await Promise.all([readPipeline(caller.supabase, stage), readTodaysSending(caller.supabase)]);
	return [describeSendsLeft(sending), describePipelineView(view)].join('\n');
}

async function readCard(caller: McpCaller, written: string): Promise<string> {
	const read = await findFirmCard(caller.supabase, written);
	if (typeof read === 'string') return read;
	const { namedRoute, ...card } = read;
	const searches = googleSearchesOf(card).map(({ label, href }) => `- ${label}: ${href}`);
	return [describeFirmCardText(card), '', describeRoute(card.name, namedRoute), '', 'Google searches a person opens from the card:', ...searches].join('\n');
}
