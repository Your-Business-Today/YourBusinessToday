import { error } from '@sveltejs/kit';
import { readArchivedRequestRecord } from '$lib/server/legacyArchives/jbb/requests/archivedRequestRecordReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchRequest = 'The export kept no request at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchRequest);
	const record = await readArchivedRequestRecord(locals.supabase, archive, params.projectId, params.requestId);
	if (record === null) error(notFound, noSuchRequest);
	return { record };
};
