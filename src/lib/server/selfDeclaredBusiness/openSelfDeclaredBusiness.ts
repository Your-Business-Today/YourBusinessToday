import { selfConnectedFirstTermsVersion } from '$lib/data/selfDeclaredBusiness/selfConnectedFirstTerms';
import { addOrganisationMember } from '$lib/server/organisations/addOrganisationMember';
import { setOrganisationModule } from '$lib/server/organisations/setOrganisationModule';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { createSelfDeclaredOrganisation } from './selfDeclaredOrganisation';
import { companyToOpen, type CompanyOnRegister } from './companyToOpen';
import { readSelfDeclaredBusiness, selfDeclaredBusinessesTable, type OpeningRefused } from './selfDeclaredBusinessRecord';
import type { OpeningGiven } from '$lib/data/selfDeclaredBusiness/openingRules';
import type { SupabaseClient } from '@supabase/supabase-js';

export type OpenedBusiness = { organisationId: string };

type Opener = { service: SupabaseClient; accountId: string; given: OpeningGiven };

/**
 * Opens a new organisation for the business an account nobody invited names, keeps who accepted the first terms for
 * a business that connects by itself, and switches its brain on. Never joins an organisation that already exists, and
 * an account opens one business only: asked again, it answers the one it has. Writes as the service, since the
 * account is not on anything yet.
 */
export async function openSelfDeclaredBusiness(accountId: string, given: OpeningGiven): Promise<OpenedBusiness | OpeningRefused> {
	const service = supabaseServiceClient();
	const existing = await readSelfDeclaredBusiness(service, accountId);
	if (existing !== null) return { organisationId: existing.organisationId };
	const company = await companyToOpen(given.companyNumber);
	if ('refusal' in company) return company;
	return openFor({ service, accountId, given }, company);
}

async function openFor(opener: Opener, company: CompanyOnRegister): Promise<OpenedBusiness | OpeningRefused> {
	const { service, accountId } = opener;
	const organisation = await createSelfDeclaredOrganisation(service, company, accountId);
	if ('refusal' in organisation) return organisation;
	const organisationId = organisation.id;
	await keepAcceptance(opener, company, organisationId);
	await addOrganisationMember(service, { organisationId, accountId, isManager: true, addedBy: accountId });
	await setOrganisationModule(service, { organisationId, module: 'business_brain', isOn: true, switchedBy: accountId });
	return { organisationId };
}

async function keepAcceptance({ service, accountId, given }: Opener, company: CompanyOnRegister, organisationId: string): Promise<void> {
	const row = {
		account_id: accountId,
		organisation_id: organisationId,
		company_number: company.companyNumber,
		company_name: company.name,
		accepted_name: given.acceptedName,
		accepted_role: given.acceptedRole,
		terms_version: selfConnectedFirstTermsVersion
	};
	const { error } = await service.from(selfDeclaredBusinessesTable).insert(row);
	if (error) throw error;
}
