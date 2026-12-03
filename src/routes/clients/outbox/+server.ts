import { pipelineStages } from '$lib/data/pipeline/pipelineStages';
import { redirectToPipeline } from '$lib/server/pipeline/redirectToPipeline';
import type { RequestHandler } from './$types';

/** The Outbox became a stage of the one Pipeline page. */
export const GET: RequestHandler = () => redirectToPipeline(pipelineStages.sent);
