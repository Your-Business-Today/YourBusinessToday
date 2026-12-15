import { error } from '@sveltejs/kit';
import { readArchivedVariationRecord } from '$lib/server/legacyArchives/jbb/variations/archivedVariationRecordReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchVariation = 'The export kept no variation at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchVariation);
	const record = await readArchivedVariationRecord(locals.supabase, archive, params.projectId, params.variationOrderId);
	if (record === null) error(notFound, noSuchVariation);
	return { record };
};
