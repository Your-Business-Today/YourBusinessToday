import { readSitePhotos } from '$lib/server/legacyArchives/jbb/progress/archivedSitePhotosReader';
import { sitePhotoViewAskedFor } from '$lib/legacyArchives/jbb/progress/sitePhotoViews';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const photos = archive === null ? [] : await readSitePhotos(locals.supabase, archive);
	return { photos, view: sitePhotoViewAskedFor(url) };
};
