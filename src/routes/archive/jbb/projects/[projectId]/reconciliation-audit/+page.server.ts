import { error } from '@sveltejs/kit';
import { readReconciliationAuditOf } from '$lib/server/legacyArchives/jbb/finance/reconciliationAuditReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const audit = await readReconciliationAuditOf(locals.supabase, archive, params.projectId);
	if (audit === null) error(notFound, noSuchProject);
	return audit;
};
