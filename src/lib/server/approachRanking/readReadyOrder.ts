import type { SupabaseClient } from '@supabase/supabase-js';
import { inRankedOrder } from '$lib/data/approachRanking/readyOrder';
import { pipelineStages } from '$lib/data/pipeline/pipelineStages';
import { readPipelineFacts } from '$lib/server/pipeline/readPipelineFacts';
import { stageOf, type PipelineFacts } from '$lib/data/pipeline/pipelineFacts';

/** Every firm at Ready to send, in ranked order. */
export async function readReadyOrder(supabase: SupabaseClient): Promise<PipelineFacts[]> {
	const firms = await readPipelineFacts(supabase);
	return inRankedOrder(firms.filter((facts) => stageOf(facts) === pipelineStages.readyToSend));
}
