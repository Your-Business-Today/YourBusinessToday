import { fitsOrganisationName } from '$lib/data/organisationRules';
import type { CompanyOnRegister } from './companyToOpen';
import type { OpeningRefused } from './selfDeclaredBusinessRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

const uniqueViolation = '23505';

export const organisationRefusals = {
	alreadyOpened:
		'An organisation for that company is already on Your Business Today. Book a call at the contact page and we will link your login to it.',
	nameTooLong: 'That company\'s name is too long for an organisation here. Book a call at the contact page and we will open it for you.'
} as const;

/**
 * A new top-level organisation for the company, linked to no lead: named as Companies House names it, or with its
 * number after the name when another organisation carries that name. Never an organisation that already exists.
 */
export async function createSelfDeclaredOrganisation(
	service: SupabaseClient,
	company: CompanyOnRegister,
	accountId: string
): Promise<{ id: string } | OpeningRefused> {
	const namesToTry = [company.name, `${company.name} (${company.companyNumber})`].filter(fitsOrganisationName);
	if (namesToTry.length === 0) return { refusal: organisationRefusals.nameTooLong };
	for (const name of namesToTry) {
		const created = await createNamed(service, name, accountId);
		if (created !== null) return created;
	}
	return { refusal: organisationRefusals.alreadyOpened };
}

async function createNamed(service: SupabaseClient, name: string, accountId: string): Promise<{ id: string } | null> {
	const { data, error } = await service.from('organisations').insert({ name, created_by: accountId }).select('id').single();
	if (error !== null && error.code === uniqueViolation) return null;
	if (error) throw error;
	return { id: data.id as string };
}
