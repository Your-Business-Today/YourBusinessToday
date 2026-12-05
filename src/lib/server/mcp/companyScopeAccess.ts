import { getProjectsUnderOrganisations } from '$lib/server/organisations/getProjectsUnderOrganisations';
import { noSuchOrganisation, reachableOrganisation } from './organisationAccess';
import { readOptionalText } from './actionTypes';
import { reachableProjectIds } from './projectAccess';
import type { CompanyScope } from '$lib/server/owed/companyScope';
import type { McpCaller } from './resolveMcpCaller';

export const companyFieldName = 'organisationId';

export const unreachableCompany = `${companyFieldName}: ${noSuchOrganisation} Nothing was read.`;

/** Every project the caller can reach, across every organisation. */
export function everyCompany(caller: McpCaller): CompanyScope {
	return { projectIds: reachableProjectIds(caller), organisation: null };
}

/**
 * The scope a list reads over: the caller's projects under the organisation sent, or every project
 * they reach when none was sent; a refusal naming the field when they cannot reach that organisation.
 */
export async function readCompanyScope(caller: McpCaller, input: Record<string, unknown>): Promise<CompanyScope | string> {
	const organisationId = readOptionalText(input, companyFieldName);
	if (organisationId === null) return everyCompany(caller);
	const organisation = await reachableOrganisation(caller, organisationId);
	if (organisation === null) return unreachableCompany;
	const projectsUnderIt = await getProjectsUnderOrganisations(caller.supabase, [organisation.id]);
	const reachable = reachableProjectIds(caller);
	const projectIds = projectsUnderIt.map((project) => project.id).filter((projectId) => reachable.includes(projectId));
	return { projectIds, organisation: { id: organisation.id, name: organisation.name } };
}
