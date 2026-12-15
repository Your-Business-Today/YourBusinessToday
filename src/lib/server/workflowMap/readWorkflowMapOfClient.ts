import { confirmationsOfMaps } from '$lib/data/workflowMap/mapConfirmationsOf';
import { recordAiFirstMapSeen } from './aiFirstMapFirstSeen';
import { findOrganisationOfClient } from '$lib/server/onboarding/findOrganisationOfClient';
import { readMapStandings } from './readMapStandings';
import { readConfirmedMapVersions } from './readConfirmedMapVersions';
import { readOrganisationWorkflowMaps } from './readOrganisationWorkflowMaps';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { MapConfirmations } from '$lib/data/workflowMap/mapConfirmed';
import type { MapStandings } from '$lib/data/workflowMap/stationReview';
import type { OrganisationWorkflowMaps } from '$lib/data/workflowMap/organisationWorkflowMaps';

/** A client's latest Before and After, where each of their stations stands, and which of the two they confirmed. */
export type ClientWorkflowMap = { maps: OrganisationWorkflowMaps; standings: MapStandings; confirmations: MapConfirmations };

/**
 * The workflow map of a client's organisation; none before the client is set up. The map's tables are the
 * server's alone, so this reads with the service key: only call it once the caller has been let in to this
 * client, so a contact only ever reads their own organisation's map.
 */
export async function readWorkflowMapOfClient(clientId: string): Promise<ClientWorkflowMap | null> {
	const service = supabaseServiceClient();
	const organisationId = await findOrganisationOfClient(service, clientId);
	if (organisationId === null) return null;
	return readWorkflowMapOfOrganisation(service, organisationId);
}

/**
 * The client's workflow map as their own contact opens it: the same reading, and the day it first shows them an
 * AI-first map is kept, once.
 */
export async function readWorkflowMapForContact(clientId: string, accountId: string): Promise<ClientWorkflowMap | null> {
	const service = supabaseServiceClient();
	const organisationId = await findOrganisationOfClient(service, clientId);
	if (organisationId === null) return null;
	const reading = await readWorkflowMapOfOrganisation(service, organisationId);
	const { maps } = reading;
	if (maps.after !== null) await recordAiFirstMapSeen(service, { organisationId, accountId });
	return reading;
}

async function readWorkflowMapOfOrganisation(service: SupabaseClient, organisationId: string): Promise<ClientWorkflowMap> {
	const maps = await readOrganisationWorkflowMaps(service, organisationId);
	const [standings, confirmed] = await Promise.all([
		readMapStandings(service, organisationId, maps),
		readConfirmedMapVersions(service, organisationId)
	]);
	return { maps, standings, confirmations: confirmationsOfMaps(confirmed, maps) };
}
