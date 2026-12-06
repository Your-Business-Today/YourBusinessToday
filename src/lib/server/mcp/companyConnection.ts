import { isUuid } from '$lib/data/isUuid';
import { protectedResourcePath } from '$lib/server/oauth/oauthSettings';
import { reachableOrganisation } from './organisationAccess';
import { refusedToolCall, toolCallMethod } from './toolCallRefusal';
import type { McpCaller } from './resolveMcpCaller';
import type { McpRequest } from './readMcpRequest';
import type { NamedCompany } from '$lib/server/owed/companyScope';

export const plainAddressReachesEveryCompany = `The plain connector address, ending ${protectedResourcePath}, reaches every company.`;

export const companyAddressRefusal =
	'This connector address is fixed to one company, and the account signed in is not on it or it does not exist. ' +
	`${plainAddressReachesEveryCompany} Ask a project manager of the company to add you if you should be on it. Nothing was done.`;

/**
 * The caller fixed to the company its connector address names, once it reaches that company as list_organisations
 * would show it; null for a company it cannot reach, an unknown one and a malformed id alike, so none is told apart.
 */
export async function callerFixedToCompany(caller: McpCaller, organisationId: string): Promise<McpCaller | null> {
	if (!isUuid(organisationId)) return null;
	const organisation = await reachableOrganisation(caller, organisationId);
	if (organisation === null) return null;
	return { ...caller, fixedCompany: { id: organisation.id, name: organisation.name } };
}

/** A tool call through a company address the caller cannot reach is refused; connecting and listing stay open. */
export function refusalAtCompanyAddress(request: McpRequest): Record<string, unknown> | null {
	if (request.method !== toolCallMethod) return null;
	return refusedToolCall(request, companyAddressRefusal);
}

/** What get_current_context says of a connection fixed to one company; nothing for the plain address. */
export function fixedCompanyLine(caller: McpCaller): string | null {
	const { fixedCompany } = caller;
	if (fixedCompany === undefined) return null;
	return fixedCompanySentence(fixedCompany);
}

function fixedCompanySentence(company: NamedCompany): string {
	return (
		`This connection is fixed to ${company.name}: what is waiting on you, your summary, the one-item turn and the ` +
		`count of open work show only ${company.name}'s work, with no organisationId needed. ${plainAddressReachesEveryCompany}`
	);
}
