import { redirect } from '@sveltejs/kit';
import { pipelineHref, type PipelineStage } from '$lib/data/pipeline/pipelineStages';

const movedForGood = 301;

/** An old sales page's address now lands on the Pipeline at the stage that page used to show. */
export function redirectToPipeline(stage: PipelineStage): never {
	redirect(movedForGood, pipelineHref(stage));
}
