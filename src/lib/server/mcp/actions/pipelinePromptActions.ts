import { batchResearchPromptOf } from '$lib/data/pipeline/batchResearchPrompt';
import { firmPromptOf } from '$lib/data/pipeline/firmPrompt';
import { objectSchema, readText, textField } from '../actionTypes';
import { pipelineStages } from '$lib/data/pipeline/pipelineStages';
import { findFirmCard } from '$lib/server/pipeline/findFirmCard';
import { readPipeline } from '$lib/server/pipeline/readPipeline';
import { researchPromptOf } from '$lib/data/pipeline/researchPrompt';
import type { FirmCard } from '$lib/data/pipeline/firmCard';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** The prompts the Pipeline's copy buttons give, by name. */
const pipelinePrompts = { batch: 'batch', research: 'research', refine: 'refine' } as const;

const firmPrompts: Record<string, (card: Omit<FirmCard, 'route'>) => string> = {
	[pipelinePrompts.research]: researchPromptOf,
	[pipelinePrompts.refine]: firmPromptOf
};

const promptRefusal = `prompt is one of ${Object.values(pipelinePrompts).join(', ')}. Nothing was read.`;
const firmNeeded = 'companyNumber: give the firm this prompt is for. Nothing was read.';

/** The Pipeline's Copy batch prompt, Copy research prompt and Copy refine prompt, word for word, through the connector. */
export const pipelinePromptActions: McpAction[] = [
	{
		name: 'read_pipeline_prompt',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary:
			'the prompt a Pipeline copy button gives, word for word: batch (a first look at the first firms at Researching), ' +
			'research (one firm’s findings in detail) or refine (one firm worked again with what was added)',
		guidance: 'Follow the prompt it gives as if the person had pasted it. The same functions build the buttons on /clients/pipeline.',
		inputSchema: objectSchema(
			{
				prompt: { type: 'string', enum: Object.values(pipelinePrompts), description: 'Which prompt' },
				companyNumber: textField('The firm, for research or refine; left out for batch')
			},
			['prompt']
		),
		run: async (caller, input) => readPrompt(caller, input)
	}
];

async function readPrompt(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const prompt = readText(input, 'prompt');
	if (prompt === pipelinePrompts.batch) return readBatchPrompt(caller);
	const promptOf = firmPrompts[prompt];
	if (promptOf === undefined) return promptRefusal;
	const companyNumber = readText(input, 'companyNumber');
	if (companyNumber === '') return firmNeeded;
	const read = await findFirmCard(caller.supabase, companyNumber);
	if (typeof read === 'string') return read;
	return promptOf(read);
}

async function readBatchPrompt(caller: McpCaller): Promise<string> {
	const { rows } = await readPipeline(caller.supabase, pipelineStages.researching);
	return batchResearchPromptOf(rows);
}
