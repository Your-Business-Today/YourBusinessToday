import type { PipelineRow } from './pipelineView';

/** How many Researching firms one batch prompt takes to a Claude at once. */
export const firmsInOneBatch = 10;

/** The firms the batch prompt takes: the first at Researching, as the Pipeline lists them. */
export function firstBatchOf(rows: PipelineRow[]): PipelineRow[] {
	return rows.slice(0, firmsInOneBatch);
}

/**
 * What Copy batch prompt puts on the clipboard: a quick first look at the first firms at Researching, kept through the
 * connector, ending in which are worth the full research. Nothing is written to any firm.
 */
export function batchResearchPromptOf(rows: PipelineRow[]): string {
	const batch = firstBatchOf(rows);
	return [
		`Using the Your Business Today connector, take a first look at these ${batch.length} firms waiting at Researching on the sales Pipeline.`,
		'',
		'For each firm, quickly:',
		'1. read_pipeline with its companyNumber for its card.',
		'2. Find its website. Say in a line what it does, roughly how big it is and who runs it.',
		'3. Keep anything you are sure of with save_prospect_finding, with the public page you read it on.',
		'4. Say whether it is worth the full research or not, with one line why: is it a business that runs on enough admin, data and people for us to make it AI first?',
		'',
		'Then show me a table: the firm, what it does, its size, who runs it, worth it or not. Do not write or send any email. I skip the ones not worth it on the Pipeline, or ask you to with skip_prospect.',
		'',
		'The firms:',
		...batch.map((row) => `- ${row.name} (${row.companyNumber})`)
	].join('\n');
}
