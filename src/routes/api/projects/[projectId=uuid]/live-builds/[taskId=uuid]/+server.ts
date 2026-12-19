import { json } from '@sveltejs/kit';
import { answerBuildSeen } from '$lib/server/liveBuildChecks/liveBuildDoor';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

/** A project's own system says what it saw of one live build here, as docs/live-build-checks.md describes. */
export const POST: RequestHandler = async ({ params, request }) => {
	const call = { projectId: params.projectId, taskId: params.taskId, authorisation: request.headers.get('authorization'), text: await request.text() };
	const answer = await answerBuildSeen(supabaseServiceClient(), call, new Date());
	return json(answer.body, { status: answer.status });
};
