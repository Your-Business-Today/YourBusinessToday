import { json } from '@sveltejs/kit';
import { answerErrorReport } from '$lib/server/projectErrors/errorReportDoor';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

/** A project's own system reports an error here with the project's key, as docs/project-errors.md describes. */
export const POST: RequestHandler = async ({ params, request }) => {
	const text = await request.text();
	const authorisation = request.headers.get('authorization');
	const answer = await answerErrorReport(supabaseServiceClient(), params.projectId, authorisation, text, new Date());
	return json(answer.body, { status: answer.status });
};
