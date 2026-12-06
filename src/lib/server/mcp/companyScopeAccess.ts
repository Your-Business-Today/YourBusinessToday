import { companyFieldName } from '$lib/data/companyFilter';
import { activeProjectsOf } from '$lib/server/owed/activeScope';
import { companyScopeAmong, everyCompanyAmong } from '$lib/server/owed/companyProjects';
import { noSuchOrganisation, reachableOrganisation } from './organisationAccess';
import { plainAddressReachesEveryCompany } from './companyConnection';
import { readOptionalFlag, readOptionalText } from './actionTypes';
import { reachableProjectIds } from './projectAccess';
import type { CompanyScope, NamedCompany } from '$lib/server/owed/companyScope';
import type { McpCaller } from './resolveMcpCaller';

export { companyFieldName };

export const unreachableCompany = `${companyFieldName}: ${noSuchOrganisation} Nothing was read.`;

/** The field that asks for the work on projects on hold or closed as well as the active ones. */
export const includeOnHoldFieldName = 'includeProjectsOnHold';

const includeOnHoldRefusal = `${includeOnHoldFieldName} is true or false, or left out. Nothing was read.`;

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
	return everyCompanyAmong(reachableProjectIds(caller));
}

/**
 * The scope a list reads over: the company the connection is fixed to, else the caller's projects under the
 * organisation sent, or every project they reach when none was sent; the projects on hold or closed left out
 * unless asked for. A refusal names the field for an organisation they cannot reach, or one other than the
 * company the connection is fixed to.
 */
export async function readCompanyScope(caller: McpCaller, input: Record<string, unknown>): Promise<CompanyScope | string> {
	const isIncludingOnHold = readOptionalFlag(input, includeOnHoldFieldName);
	if (isIncludingOnHold === null) return includeOnHoldRefusal;
	const scope = await readScopeOfCompany(caller, input);
	if (typeof scope === 'string' || isIncludingOnHold) return scope;
	return activeProjectsOf(caller.supabase, scope);
}

async function readScopeOfCompany(caller: McpCaller, input: Record<string, unknown>): Promise<CompanyScope | string> {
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

function companyScopeOf(caller: McpCaller, company: NamedCompany): Promise<CompanyScope> {
	return companyScopeAmong(caller.supabase, reachableProjectIds(caller), company);
}
