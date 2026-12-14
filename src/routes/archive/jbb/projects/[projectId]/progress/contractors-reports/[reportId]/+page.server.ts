import { error } from '@sveltejs/kit';
import { readContractorsReport } from '$lib/server/legacyArchives/jbb/contractorsReports/contractorsReportsReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchReport = "The export kept no Contractor's Report at this address.";

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchReport);
	const read = await readContractorsReport(locals.supabase, archive, params.projectId, params.reportId);
	if (read === null) error(notFound, noSuchReport);
	return read;
};
