import { isShowingCompleted } from '$lib/legacyArchives/jbb/projects/completedProjectsToggle';
import { readProjectsListedIn } from '$lib/server/legacyArchives/jbb/projects/archivedProjectsReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const listings = archive === null ? [] : await readProjectsListedIn(locals.supabase, archive);
	const isShowing = isShowingCompleted(url);
	const liveListings = listings.filter((listing) => !listing.isFinished);
	return { listings: isShowing ? listings : liveListings, activeCount: liveListings.length, isShowingCompleted: isShowing };
};
