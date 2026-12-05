import { getOwingPerson } from './owingPerson';
import { getWhatPersonOwes, type WhatPersonOwes } from './whatPersonOwes';
import type { CompanyScope } from './companyScope';
import type { McpCaller } from '$lib/server/mcp/resolveMcpCaller';

/** What the signed-in person owes on the projects of the scope, named in titles as given or by their account. */
export async function getWhatCallerOwes(
	caller: McpCaller,
	givenTitleName: string | null,
	scope: CompanyScope
): Promise<WhatPersonOwes> {
	const person = await getOwingPerson(caller.supabase, caller.accountId, givenTitleName);
	return getWhatPersonOwes(caller.supabase, person, scope);
}
