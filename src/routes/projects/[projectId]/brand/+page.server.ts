import { findBrandSummary } from '$lib/server/brandKits/keepBrandSummary';
import { productBrand } from '$lib/server/brandKits/brandKitOwner';
import { productHolder } from '$lib/server/brandKits/brandHolder';
import { readBrandKitPage } from '$lib/server/brandKits/readBrandKitPage';
import type { PageServerLoad } from './$types';

/** A product's Brand tab: its own brand, read over its organisation's. */
export const load: PageServerLoad = async ({ locals, parent }) => {
	const { project, brandOrganisation } = await parent();
	const product = { id: project.id, name: project.name };
	const [kit, summary] = await Promise.all([
		readBrandKitPage(locals.supabase, productHolder(brandOrganisation, product)),
		findBrandSummary(locals.supabase, productBrand(project.id))
	]);
	return { kit, summary };
};
