import { requirePortalNews } from '$lib/server/portal/requirePortalNews';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	const { visitor } = await requirePortalNews(locals);
	return { visitor };
};
