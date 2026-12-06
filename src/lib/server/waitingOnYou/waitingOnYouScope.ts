import { activeProjectsOf } from '$lib/server/owed/activeScope';
import { companyScopeAmong } from '$lib/server/owed/companyProjects';
import { everyCompany } from '$lib/server/mcp/companyScopeAccess';
import { readCompanyInAddress } from '$lib/server/owed/companyInAddress';
import { reachableProjectIds } from '$lib/server/mcp/projectAccess';
import type { CompanyScope } from '$lib/server/owed/companyScope';
import type { McpCaller } from '$lib/server/mcp/resolveMcpCaller';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * The company the Waiting on you page reads: the one its address names, refused when the person cannot
 * reach it, else every company; never the side bar's pick, since this page is the every-company view.
 * Projects on hold or closed are left out, as the connector's list leaves them out until asked.
 */
export async function readWaitingOnYouScope(supabase: SupabaseClient, caller: McpCaller, address: URL): Promise<CompanyScope> {
	const scope = await scopeNamedIn(supabase, caller, address);
	return activeProjectsOf(caller.supabase, scope);
}

async function scopeNamedIn(supabase: SupabaseClient, caller: McpCaller, address: URL): Promise<CompanyScope> {
	const company = await readCompanyInAddress(supabase, address);
	if (company === null) return everyCompany(caller);
	return companyScopeAmong(caller.supabase, reachableProjectIds(caller), company);
}
