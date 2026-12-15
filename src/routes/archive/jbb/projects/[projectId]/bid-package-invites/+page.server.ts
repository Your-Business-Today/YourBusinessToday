import { error } from '@sveltejs/kit';
import { bidPackageListOf } from '$lib/legacyArchives/jbb/bidPackages/bidPackageList';
import { readBidPackagesOf } from '$lib/server/legacyArchives/jbb/bidPackages/bidPackagesReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const bidPackages = await readBidPackagesOf(locals.supabase, archive, params.projectId);
	if (bidPackages === null) error(notFound, noSuchProject);
	return { project: bidPackages.project, listings: bidPackageListOf(bidPackages.kept) };
};
