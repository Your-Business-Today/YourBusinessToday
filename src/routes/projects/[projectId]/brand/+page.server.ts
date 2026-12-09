import { documentOwnerKinds } from '$lib/projectDocuments/documentOwner';
import { documentPageActions } from '$lib/server/projectDocuments/documentPageActions';
import { findBrandSummary } from '$lib/server/brandKits/keepBrandSummary';
import { loadBrandFileStandings } from '$lib/server/brandFiles/loadBrandFileStandings';
import { productBrand } from '$lib/server/brandKits/brandKitOwner';
import { productHolder } from '$lib/server/brandKits/brandHolder';
import { reachProductPage } from '$lib/server/projectDocuments/documentPageOwner';
import { readBrandKitPage } from '$lib/server/brandKits/readBrandKitPage';
import type { Actions, PageServerLoad } from './$types';

/** A product's Brand tab: its own brand and brand files, read over its organisation's. */
export const load: PageServerLoad = async ({ locals, parent }) => {
	const { project, brandOrganisation } = await parent();
	const product = { id: project.id, name: project.name };
	const productOwner = { kind: documentOwnerKinds.project, id: project.id };
	const organisationOwner = { kind: documentOwnerKinds.organisation, id: brandOrganisation.id };
	const [kit, summary, files] = await Promise.all([
		readBrandKitPage(locals.supabase, productHolder(brandOrganisation, product)),
		findBrandSummary(locals.supabase, productBrand(project.id)),
		loadBrandFileStandings(locals.supabase, productOwner, organisationOwner)
	]);
	return { kit, summary, files };
};

export const actions = documentPageActions(reachProductPage) satisfies Actions;
