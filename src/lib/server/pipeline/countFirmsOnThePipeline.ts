import type { SupabaseClient } from '@supabase/supabase-js';
import { pipelineStages } from '$lib/data/pipeline/pipelineStages';
import { readPipelineFacts } from './readPipelineFacts';
import { stageOf } from '$lib/data/pipeline/pipelineFacts';

/** How many picked firms are on the Pipeline at any stage, as its page places them; a skipped firm is off it. */
export async function countFirmsOnThePipeline(supabase: SupabaseClient): Promise<number> {
	const everyFirm = await readPipelineFacts(supabase);
	return everyFirm.filter((facts) => stageOf(facts) !== pipelineStages.skipped).length;
}
