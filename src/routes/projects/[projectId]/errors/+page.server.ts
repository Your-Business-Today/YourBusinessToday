import { errorReportDoorPath } from '$lib/server/projectErrors/errorReportDoor';
import { findErrorKeyMadeAt } from '$lib/server/projectErrors/projectErrorKeys';
import { findProjectErrors } from '$lib/server/projectErrors/keptProjectErrors';
import { readDevelopmentTabCounts } from '$lib/server/projects/readDevelopmentTabCounts';
import { readTogether } from '$lib/server/http/readTogether';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { errorKeyActions } from './errorKeyActions';
import { resolveErrorActions } from './resolveErrorActions';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const { project, isOwner } = await requireProjectAccess(locals, params.projectId);
	const { supabase } = locals;
	const reads = await readTogether({
		errors: findProjectErrors(supabase, project.id),
		keyMadeAt: findErrorKeyMadeAt(supabase, project.id),
		developmentTabCounts: readDevelopmentTabCounts(supabase, project.id)
	});
	return { project, isOwner, doorAddress: `${url.origin}${errorReportDoorPath(project.id)}`, ...reads };
};

export const actions = { ...errorKeyActions, ...resolveErrorActions } satisfies Actions;
