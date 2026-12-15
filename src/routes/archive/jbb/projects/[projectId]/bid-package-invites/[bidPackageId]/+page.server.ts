import { error } from '@sveltejs/kit';
import { bidPackageDetailOf } from '$lib/legacyArchives/jbb/bidPackages/bidPackageDetail';
import { readBidPackagesOf } from '$lib/server/legacyArchives/jbb/bidPackages/bidPackagesReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';
const noSuchPackage = 'The export kept no bid package at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const bidPackages = await readBidPackagesOf(locals.supabase, archive, params.projectId);
	if (bidPackages === null) error(notFound, noSuchProject);
	const detail = bidPackageDetailOf(bidPackages.kept, params.bidPackageId);
	if (detail === null) error(notFound, noSuchPackage);
	return { project: bidPackages.project, detail };
};
