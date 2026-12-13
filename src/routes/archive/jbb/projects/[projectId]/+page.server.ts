import { redirect } from '@sveltejs/kit';
import { archiveHref } from '$lib/legacyArchives/jbb/jbbArchiveSite';
import type { PageServerLoad } from './$types';

const seeOther = 303;

/** A project opened from the list goes to its requests, as the portal's project page did. */
export const load: PageServerLoad = ({ params }) => {
	redirect(seeOther, archiveHref(`/projects/${params.projectId}/requests`));
};
