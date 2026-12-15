import { readBusinessBrainIndex, type BusinessBrainIndex } from '$lib/server/businessBrain/readBusinessBrainIndex';
import { readBusinessBrainPageWhole, type BusinessBrainPageRead } from '$lib/server/businessBrain/readBusinessBrainPageWhole';
import { findOrganisationOfClient } from '$lib/server/onboarding/findOrganisationOfClient';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

/**
 * The pages of a client's own brain, by part and title; none before the company has an organisation. A contact is
 * no member of the organisation, so this reads with the service key: only call it once the caller has been let in
 * to this client, so a contact only ever reads their own business's brain.
 */
export async function readBrainOfClient(clientId: string): Promise<BusinessBrainIndex | null> {
	const service = supabaseServiceClient();
	const organisationId = await findOrganisationOfClient(service, clientId);
	if (organisationId === null) return null;
	return readBusinessBrainIndex(service, organisationId, null);
}

/** One page of the client's own brain, whole, or null when their brain holds no page by that id. */
export async function readBrainPageOfClient(clientId: string, pageId: string): Promise<BusinessBrainPageRead | null> {
	const service = supabaseServiceClient();
	const organisationId = await findOrganisationOfClient(service, clientId);
	if (organisationId === null) return null;
	return readBusinessBrainPageWhole(service, organisationId, pageId);
}
