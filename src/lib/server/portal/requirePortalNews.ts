import { error } from '@sveltejs/kit';
import { findOrganisationOfClient } from '$lib/server/onboarding/findOrganisationOfClient';
import { getSwitchedOnModules } from '$lib/server/organisations/getSwitchedOnModules';
import { requirePortalVisitor } from './requirePortalVisitor';
import { requireUser } from '$lib/server/auth/requireUser';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PortalVisitor } from '$lib/portal/portalVisitor';
import type { SupabaseClient } from '@supabase/supabase-js';

const notFound = 404;
const newsModule = 'news';

/** A contact reading their organisation's news: the reader, and the service key that reads it for them. */
export type PortalNewsReader = { visitor: PortalVisitor; organisationId: string; accountId: string; service: SupabaseClient };

/**
 * The organisation made for a client, when it has Business News switched on; null otherwise. A contact is not on
 * the organisation itself, so the news is read with the service key, only ever for the contact's own client.
 */
export async function findPortalNewsOrganisation(service: SupabaseClient, clientId: string): Promise<string | null> {
	const organisationId = await findOrganisationOfClient(service, clientId);
	if (organisationId === null) return null;
	const switchedOn = await getSwitchedOnModules(service, organisationId);
	if (!switchedOn.includes(newsModule)) return null;
	return organisationId;
}

/** The signed-in contact and their organisation's news; a 404 where Business News is not switched on for it. */
export async function requirePortalNews(locals: App.Locals): Promise<PortalNewsReader> {
	const user = await requireUser(locals);
	const visitor = await requirePortalVisitor(locals);
	const service = supabaseServiceClient();
	const organisationId = await findPortalNewsOrganisation(service, visitor.clientId);
	if (organisationId === null) error(notFound, 'Business News is not switched on for your organisation.');
	return { visitor, organisationId, accountId: user.id, service };
}
