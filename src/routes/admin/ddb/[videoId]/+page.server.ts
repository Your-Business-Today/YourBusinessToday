import { error } from '@sveltejs/kit';
import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { findDdbTranscript } from '$lib/server/ddb/ddbTranscripts';
import type { PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ locals, params }) => {
	await requireAdmin(locals);
	const transcript = findDdbTranscript(params.videoId);
	if (transcript === null) error(notFound, 'DDB holds no transcript of that stream.');
	return { transcript };
};
