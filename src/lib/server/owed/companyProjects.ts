import { getProjectsUnderOrganisations } from '$lib/server/organisations/getProjectsUnderOrganisations';
import type { CompanyScope, NamedCompany } from './companyScope';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Every project the person reaches, across every organisation. */
export function everyCompanyAmong(reachableProjectIds: string[]): CompanyScope {
	return { projectIds: reachableProjectIds, organisation: null };
}

/**
 * One company's work for a person: those of its projects they reach, and the company. The connector and
 * the site both narrow a list to a company here, so the same company reads the same work on either.
 */
export async function companyScopeAmong(
	supabase: SupabaseClient,
	reachableProjectIds: string[],
	company: NamedCompany
): Promise<CompanyScope> {
	const projectsUnderIt = await getProjectsUnderOrganisations(supabase, [company.id]);
	const companyProjectIds = projectsUnderIt.map((project) => project.id);
	const projectIds = companyProjectIds.filter((projectId) => reachableProjectIds.includes(projectId));
	return { projectIds, organisation: { id: company.id, name: company.name } };
}
