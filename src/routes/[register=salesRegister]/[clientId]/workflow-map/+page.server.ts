import { readAiFirstMapSighting } from '$lib/server/workflowMap/aiFirstMapFirstSeen';
import { readLeadOfPage } from '$lib/server/clients/readLeadOfPage';
import { readOrganisationWorkflowMaps } from '$lib/server/workflowMap/readOrganisationWorkflowMaps';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { workflowMapQueryKeys } from '$lib/components/organisations/organisationPages';
import type { PageServerLoad } from './$types';

/** The map's tables are the server's alone, so they are read with the service key, once staff have been let in. */
export const load: PageServerLoad = async (event) => {
	const { client, organisationId } = await readLeadOfPage(event.locals, event);
	const { searchParams } = event.url;
	const chosenStationKey = searchParams.get(workflowMapQueryKeys.station);
	if (organisationId === null) return { client, hasOrganisation: false, maps: null, aiFirstMapFirstSeenAt: null, chosenStationKey };
	const service = supabaseServiceClient();
	const [maps, aiFirstMapFirstSeenAt] = await Promise.all([
		readOrganisationWorkflowMaps(service, organisationId),
		readAiFirstMapSighting(service, organisationId)
	]);
	return { client, hasOrganisation: true, maps, aiFirstMapFirstSeenAt, chosenStationKey };
};
