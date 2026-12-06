import { validateRecordId } from '$lib/data/isUuid';
import { currentFirstTermsVersion } from '$lib/data/leadFirstTerms/firstTermsVersion';
import { leadsRegister, registerOfStage } from '$lib/data/salesRegisters';
import { getClient } from '$lib/server/clients/getClient';
import { firstTermsLinkColumns, firstTermsLinksTable, parseFirstTermsLinkRow } from './firstTermsLinkRecord';
import type { FirstTermsLink } from '$lib/data/leadFirstTerms/firstTermsLink';
import type { Refusal } from '$lib/server/portal/portalFormReading';
import type { SupabaseClient } from '@supabase/supabase-js';

export type FirstTermsLinkRequest = { clientId: string; actorAccountId: string };

export type MadeFirstTermsLink = { companyName: string; link: FirstTermsLink; isNew: boolean };

const uniqueViolation = '23505';

/**
 * Makes a lead's link to the first terms in force, or gives back the one already made for that version, accepted or
 * not. Only staff reach this, from the lead's page or the connector. It sends nothing: staff send the link themselves.
 */
export async function makeFirstTermsLink(supabase: SupabaseClient, request: FirstTermsLinkRequest): Promise<MadeFirstTermsLink | Refusal> {
	const idRefusal = validateRecordId('clientId', request.clientId);
	if (idRefusal !== null) return { refusal: idRefusal };
	const company = await getClient(supabase, request.clientId);
	if (company === null) return { refusal: 'No company on the register has that id. Call list_clients to see them.' };
	if (registerOfStage(company.stage) !== leadsRegister) return { refusal: `${company.name} has signed, so it needs no first terms: its contract pack covers what we read.` };
	const existing = await readLinkInForce(supabase, company.id);
	if (existing !== null) return { companyName: company.name, link: existing, isNew: false };
	const made = await insertLinkInForce(supabase, request);
	if (made !== null) return { companyName: company.name, link: made, isNew: true };
	const madeMeanwhile = await readLinkInForce(supabase, company.id);
	if (madeMeanwhile === null) throw new Error(`No first terms link could be made or read for client ${company.id}`);
	return { companyName: company.name, link: madeMeanwhile, isNew: false };
}

async function readLinkInForce(supabase: SupabaseClient, clientId: string): Promise<FirstTermsLink | null> {
	const { data, error } = await supabase
		.from(firstTermsLinksTable)
		.select(firstTermsLinkColumns)
		.eq('client_id', clientId)
		.eq('terms_version', currentFirstTermsVersion)
		.maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return parseFirstTermsLinkRow(data);
}

async function insertLinkInForce(supabase: SupabaseClient, request: FirstTermsLinkRequest): Promise<FirstTermsLink | null> {
	const row = { client_id: request.clientId, terms_version: currentFirstTermsVersion, made_by: request.actorAccountId };
	const { data, error } = await supabase.from(firstTermsLinksTable).insert(row).select(firstTermsLinkColumns).single();
	if (error?.code === uniqueViolation) return null;
	if (error) throw error;
	return parseFirstTermsLinkRow(data);
}
