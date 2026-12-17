import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { listDdbTranscripts } from '$lib/server/ddb/ddbTranscripts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireAdmin(locals);
	return { transcripts: listDdbTranscripts() };
};
