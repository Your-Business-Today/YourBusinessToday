import { getProjectsUnderOrganisations } from '$lib/server/organisations/getProjectsUnderOrganisations';
import { noSuchOrganisation, reachableOrganisation } from './organisationAccess';
import { plainAddressReachesEveryCompany } from './companyConnection';
import { readOptionalText } from './actionTypes';
import { reachableProjectIds } from './projectAccess';
import type { CompanyScope, NamedCompany } from '$lib/server/owed/companyScope';
import type { McpCaller } from './resolveMcpCaller';

export const companyFieldName = 'organisationId';

export const unreachableCompany = `${companyFieldName}: ${noSuchOrganisation} Nothing was read.`;

/** The refusal of another company through a connection fixed to one, naming the field and the company. */
export function anotherCompanyThanFixed(fixedCompany: NamedCompany): string {
	const { name } = fixedCompany;
	return (
		`${companyFieldName}: this connection is fixed to ${name}, so it reads only ${name}'s work. ` +
		`Leave ${companyFieldName} out here. ${plainAddressReachesEveryCompany} Nothing was read.`
	);
}

/** Every project the caller can reach, across every organisation. */
export function everyCompany(caller: McpCaller): CompanyScope {
	return { projectIds: reachableProjectIds(caller), organisation: null };
}

/**
 * The scope a list reads over: the company the connection is fixed to, else the caller's projects under the
 * organisation sent, or every project they reach when none was sent; a refusal naming the field for an
 * organisation they cannot reach, or one other than the company the connection is fixed to.
 */
export async function readCompanyScope(caller: McpCaller, input: Record<string, unknown>): Promise<CompanyScope | string> {
	const organisationId = readOptionalText(input, companyFieldName);
	const { fixedCompany } = caller;
	if (fixedCompany !== undefined) return fixedCompanyScope(caller, fixedCompany, organisationId);
	if (organisationId === null) return everyCompany(caller);
	const organisation = await reachableOrganisation(caller, organisationId);
	if (organisation === null) return unreachableCompany;
	return companyScopeOf(caller, organisation);
}

async function fixedCompanyScope(
	caller: McpCaller,
	fixedCompany: NamedCompany,
	organisationId: string | null
): Promise<CompanyScope | string> {
	const fixedCompanyId = fixedCompany.id.toLowerCase();
	const askedCompanyId = organisationId?.toLowerCase() ?? fixedCompanyId;
	if (askedCompanyId !== fixedCompanyId) return anotherCompanyThanFixed(fixedCompany);
	return companyScopeOf(caller, fixedCompany);
}

async function companyScopeOf(caller: McpCaller, company: NamedCompany): Promise<CompanyScope> {
	const projectsUnderIt = await getProjectsUnderOrganisations(caller.supabase, [company.id]);
	const reachable = reachableProjectIds(caller);
	const projectIds = projectsUnderIt.map((project) => project.id).filter((projectId) => reachable.includes(projectId));
	return { projectIds, organisation: { id: company.id, name: company.name } };
}
