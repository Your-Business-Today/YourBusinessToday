import { createClient } from '$lib/server/clients/createClient';
import { openLeadOrganisation } from '$lib/server/onboarding/openLeadOrganisation';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { isRefusal, type Refusal } from '$lib/server/portal/portalFormReading';
import { readSelfDeclaredBusinessOf, selfDeclaredBusinessesTable, type SelfDeclaredBusiness } from './selfDeclaredBusinessRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The business now on the register: its company and the lead whose brain its organisation now is. */
export type LinkedSelfConnectedBusiness = { companyName: string; organisationId: string; leadId: string; leadName: string };

export type LinkToLead = { organisationId: string; clientId: string; actorAccountId: string };
export type AddAsLead = { supabase: SupabaseClient; organisationId: string; keptByOrganisationId: string; actorAccountId: string };

export const selfConnectedRefusals = {
	notSelfConnected: { refusal: 'No business that connected by itself opened that organisation. Call list_self_connected_businesses to see them.' },
	alreadyLinked: { refusal: 'That business is already linked to a lead. Nothing was done.' }
} as const;

/**
 * Links a business that connected by itself to a lead already on the register: its organisation becomes the lead's,
 * with the brain it built, and its account is no longer held to it or limited. A lead that has its own organisation
 * already is refused, since a company has one organisation.
 */
export async function linkSelfConnectedToLead(link: LinkToLead): Promise<LinkedSelfConnectedBusiness | Refusal> {
	const service = supabaseServiceClient();
	const business = await unlinkedBusinessOf(service, link.organisationId);
	if (isRefusal(business)) return business;
	return linkToLead(service, business, link);
}

/** Adds a business that connected by itself to the register as a new lead, marked as connected by itself, and links it. */
export async function addSelfConnectedAsLead(addition: AddAsLead): Promise<LinkedSelfConnectedBusiness | Refusal> {
	const service = supabaseServiceClient();
	const { supabase, organisationId, keptByOrganisationId, actorAccountId } = addition;
	const business = await unlinkedBusinessOf(service, organisationId);
	if (isRefusal(business)) return business;
	const seed = { name: business.companyName, website: '', ownerId: actorAccountId, keptByOrganisationId, source: 'self_connected' as const };
	const clientId = await createClient(supabase, seed, actorAccountId);
	return linkToLead(service, business, { organisationId, clientId, actorAccountId });
}

async function unlinkedBusinessOf(service: SupabaseClient, organisationId: string): Promise<SelfDeclaredBusiness | Refusal> {
	const business = await readSelfDeclaredBusinessOf(service, organisationId);
	if (business === null) return selfConnectedRefusals.notSelfConnected;
	if (business.isLinked) return selfConnectedRefusals.alreadyLinked;
	return business;
}

async function linkToLead(service: SupabaseClient, business: SelfDeclaredBusiness, link: LinkToLead): Promise<LinkedSelfConnectedBusiness | Refusal> {
	const opened = await openLeadOrganisation(link);
	if (isRefusal(opened)) return opened;
	await markLinked(service, business, link.actorAccountId);
	return { companyName: business.companyName, organisationId: business.organisationId, leadId: link.clientId, leadName: opened.companyName };
}

async function markLinked(service: SupabaseClient, business: SelfDeclaredBusiness, actorAccountId: string): Promise<void> {
	const linked = { linked_at: new Date().toISOString(), linked_by: actorAccountId };
	const { error } = await service.from(selfDeclaredBusinessesTable).update(linked).eq('account_id', business.accountId);
	if (error) throw error;
}
