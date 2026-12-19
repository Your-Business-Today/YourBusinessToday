import { json } from '@sveltejs/kit';
import { answerBuildsToSee } from '$lib/server/liveBuildChecks/liveBuildDoor';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

/** A project's own system reads its builds still to be seen working here, as docs/live-build-checks.md describes. */
export const GET: RequestHandler = async ({ params, request }) => {
	const authorisation = request.headers.get('authorization');
	const answer = await answerBuildsToSee(supabaseServiceClient(), params.projectId, authorisation, new Date());
	return json(answer.body, { status: answer.status });
};
