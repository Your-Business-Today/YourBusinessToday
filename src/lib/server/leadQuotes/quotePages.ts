import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import type { Client } from '$lib/server/clients/clientRecord';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { findRegisteredClient } from './fileQuoteForClient';

/** What a quote's page works on: the organisation selling, the company on its register, who is looking, and the client that reads for them. */
export type QuotePlace = { organisationId: string; organisationName: string; client: Client; accountId: string; service: SupabaseClient };

const notFound = 404;
const salesModule = 'sales';
const versionQueryKey = 'version';

/**
 * The quote page's place, once the person is known to use Sales on the organisation and the company is on its own
 * register; not found otherwise. The service client reads past the Books and register policies only after that.
 */
export async function requireQuotePlace(locals: App.Locals, organisationId: string, clientId: string): Promise<QuotePlace> {
	const { organisation, user } = await requireOrganisationModule(locals, organisationId, salesModule);
	const service = supabaseServiceClient();
	const client = await findRegisteredClient(service, organisation.id, clientId);
	if (typeof client === 'string') error(notFound, 'That company is not on this register');
	return { organisationId: organisation.id, organisationName: organisation.name, client, accountId: user.id, service };
}

/** The version the address asks for, or null for the latest. */
export function askedQuoteVersion(url: URL): number | null {
	const asked = Number(url.searchParams.get(versionQueryKey));
	const isVersion = Number.isInteger(asked) && asked >= 1;
	return isVersion ? asked : null;
}
