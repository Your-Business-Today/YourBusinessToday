import { fail, type RequestEvent } from '@sveltejs/kit';
import { createTask, readNewTaskSeed } from '$lib/server/projects/createTask';
import { giveNewTaskToOwner, readNewTaskOwner } from '$lib/server/projects/newTaskOwner';
import { newTaskRefusal } from '$lib/server/projects/newTaskRefusal';
import { similarTasksFailure } from '$lib/server/projects/similarTasksForNewTask';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { isStaffMember } from '$lib/server/auth/requireOrganisationAccess';
import { withRaiserAutocomplete } from '$lib/data/autocompleteStanding';
import { sharedFixRefusal } from '$lib/data/sharedFaults/sharedFault';
import { raiseAcrossType } from '$lib/server/sharedFaults/raiseAcrossType';

/**
 * Raise a task from the new-task form, given to the owner it names, unless it is refused or open tasks
 * on the project look like it and the person has not chosen to raise it anyway. A FIX ticked as shared
 * by the project's type is raised on every other active product of the type as well.
 */
export async function createTaskAction({ locals, params, request }: RequestEvent<{ projectId: string }>) {
	const { user, project } = await requireProjectAccess(locals, params.projectId);
	const formData = await request.formData();
	const seed = readNewTaskSeed(formData);
	if (seed === null) return fail(400, { message: 'A task title is required.' });
	const isShared = formData.get('sharedByType') === 'true';
	const sharingRefusal = isShared ? sharedFixRefusal(project, seed) : null;
	if (sharingRefusal !== null) return fail(400, { message: sharingRefusal });
	const refusal = await newTaskRefusal(locals.supabase, params.projectId, seed);
	if (refusal !== null) return fail(400, { message: refusal });
	const owner = await readNewTaskOwner(locals.supabase, params.projectId, formData);
	if (owner.refusal !== null) return fail(400, { message: owner.refusal });
	const similar = await similarTasksFailure(locals.supabase, params.projectId, seed, formData);
	if (similar !== null) return similar;
	const raised = withRaiserAutocomplete(seed, await isStaffMember(locals));
	const taskId = await createTask(locals.supabase, params.projectId, raised, user.id);
	await giveNewTaskToOwner(locals.supabase, taskId, owner.ownerIds);
	if (isShared) await raiseAcrossType(locals.supabase, project, { taskId, seed: raised }, user.id);
	return {};
}
