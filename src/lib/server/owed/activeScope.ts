import { getOnHoldProjectIds, getSetAsideProjectIds } from '$lib/server/projects/getSetAsideProjectIds';
import type { CompanyScope } from './companyScope';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * The scope with its projects on hold or closed taken out and named, so a list of what is owed shows the
 * active projects' work alone, as the organisation's Tasks page does until it is asked for the rest. The
 * ones on hold are named apart, because an ask still waiting on someone there is still theirs to answer.
 */
export async function activeProjectsOf(supabase: SupabaseClient, scope: CompanyScope): Promise<CompanyScope> {
	const setAsideProjectIds = await getSetAsideProjectIds(supabase, scope.projectIds);
	if (setAsideProjectIds.length === 0) return scope;
	const onHoldProjectIds = await getOnHoldProjectIds(supabase, setAsideProjectIds);
	const projectIds = scope.projectIds.filter((projectId) => !setAsideProjectIds.includes(projectId));
	return { ...scope, projectIds, setAsideProjectIds, onHoldProjectIds };
}
