import { findCampaigns } from '$lib/server/brandCampaigns/findCampaigns';
import { findProductBrands } from '$lib/server/brandKits/findProductBrands';
import { organisationHolder } from '$lib/server/brandKits/brandHolder';
import { readBrandKitPage } from '$lib/server/brandKits/readBrandKitPage';
import { readPiecesAwaitingApproval } from '$lib/server/brandContent/readPiecesAwaitingApproval';
import { documentOwnerKinds } from '$lib/projectDocuments/documentOwner';
import { documentPageActions } from '$lib/server/projectDocuments/documentPageActions';
import { loadBrandFileStandings } from '$lib/server/brandFiles/loadBrandFileStandings';
import { reachOrganisationPage } from '$lib/server/projectDocuments/documentPageOwner';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, parent }) => {
	const { brandOrganisation } = await parent();
	const organisationOwner = { kind: documentOwnerKinds.organisation, id: params.organisationId };
	const [kit, awaitingApproval, campaigns, products, files] = await Promise.all([
		readBrandKitPage(locals.supabase, organisationHolder(brandOrganisation)),
		readPiecesAwaitingApproval(locals.supabase, params.organisationId),
		findCampaigns(locals.supabase, params.organisationId),
		findProductBrands(locals.supabase, params.organisationId),
		loadBrandFileStandings(locals.supabase, organisationOwner, null)
	]);
	return { kit, awaitingApproval, campaigns, products, files };
};

export const actions = documentPageActions(reachOrganisationPage) satisfies Actions;
