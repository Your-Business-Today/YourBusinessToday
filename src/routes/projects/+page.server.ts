import { fail } from '@sveltejs/kit';
import { createProject } from '$lib/server/projects/createProject';
import { deleteProject } from '$lib/server/projects/deleteProject';
import { getLatestKitVersion } from '$lib/server/kit/kitVersions';
import { getAssignedTaskCounts } from '$lib/server/projects/getAssignedTaskCounts';
import { getOrganisations } from '$lib/server/organisations/getOrganisations';
import { getPickableOrganisations } from '$lib/server/organisations/leadOrganisations';
import { companyFilterOf } from '$lib/data/companyFilter';
import { getProjectsForUser } from '$lib/server/projects/getProjectsForUser';
import { getTasksWaitingOnYou } from '$lib/server/conversations/getTasksWaitingOnYou';
import { parseRank } from '$lib/server/ordering/rankInput';
import { projectsPageWithin, readProjectsPageScope } from '$lib/server/projects/projectsPageScope';
import { projectsTabCookie, rememberedProjectsTab } from '$lib/data/projectsTab';
import { projectOrderActions } from './projectOrderActions';
import { addMeActions } from './addMeActions';
import { unjoinedProjectsFor } from '$lib/server/projects/everyProject/administratorsView';
import { readOrganisationChoice } from '$lib/server/organisations/organisationChoiceForm';
import { setProjectPosition } from '$lib/server/projects/projectShownOrder';
import { readShownIds, shownIdsField } from '$lib/data/shownIds';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { requireUser } from '$lib/server/auth/requireUser';
import { isStaffMember } from '$lib/server/auth/requireOrganisationAccess';
import { parseProjectDetailsForm } from '$lib/server/projects/projectDetailsForm';
import { saveProjectDetails } from '$lib/server/projects/saveProjectDetails';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, cookies, url }) => {
	const user = await requireUser(locals);
	const { supabase } = locals;
	const assignedTaskCounts = getAssignedTaskCounts(supabase, user.id);
	const readScope = async () => {
		const layout = await parent();
		return readProjectsPageScope(supabase, user.id, url, layout.framePicks);
	};
	const [everyWaitingTask, everyProject, organisations, latestKitVersion, scope, unjoinedProjects, canSeeAutocomplete] = await Promise.all([
		getTasksWaitingOnYou(supabase, user.id),
		getProjectsForUser(supabase, user.id, assignedTaskCounts),
		getPickableOrganisations(supabase),
		getLatestKitVersion(supabase),
		readScope(),
		unjoinedProjectsFor(locals, user.id),
		isStaffMember(locals)
	]);
	const { projects, waitingTasks } = projectsPageWithin(everyProject, everyWaitingTask, scope);
	const companyFilter = companyFilterOf(organisations, scope.organisation);
	const rememberedTab = rememberedProjectsTab(cookies.get(projectsTabCookie));
	const reading = { waitingTasks, projects, organisations, latestKitVersion, rememberedTab, companyFilter, unjoinedProjects };
	return { ...reading, canSeeAutocomplete };
};

export const actions: Actions = {
	...projectOrderActions,
	...addMeActions,
	createProject: async ({ locals, request }) => {
		const user = await requireUser(locals);
		const formData = await request.formData();
		const name = String(formData.get('name') ?? '').trim();
		const description = String(formData.get('description') ?? '').trim();
		const repositoryUrl = String(formData.get('repositoryUrl') ?? '').trim();
		if (name === '') return fail(400, { message: 'A project name is required.' });
		const choice = readOrganisationChoice(formData, await getOrganisations(locals.supabase));
		if ('refusal' in choice) return fail(400, { message: choice.refusal });
		await createProject(locals.supabase, {
			name,
			description,
			organisationId: choice.organisationId,
			repositoryUrl,
			ownerId: user.id,
			createdBy: user.id
		});
		return { message: `Project "${name}" created.` };
	},
	updateProject: async ({ locals, request }) => {
		const formData = await request.formData();
		const projectId = String(formData.get('projectId') ?? '');
		if (projectId === '') return fail(400, { message: 'A project is required.' });
		const edit = parseProjectDetailsForm(formData);
		if ('refusal' in edit) return fail(400, { message: edit.refusal });
		const { update } = edit;
		const { user, project } = await requireProjectAccess(locals, projectId);
		const saveRefusal = await saveProjectDetails(locals, project, update, formData);
		if (saveRefusal !== null) return fail(400, { message: saveRefusal });
		const priority = parseRank(formData.get('priority'));
		const shownIds = readShownIds(formData.get(shownIdsField));
		if (priority !== null) await setProjectPosition(locals.supabase, projectId, priority, shownIds, user.id);
		return { message: `Project "${update.name}" saved.` };
	},
	deleteProject: async ({ locals, request }) => {
		const formData = await request.formData();
		const projectId = String(formData.get('projectId') ?? '');
		if (projectId === '') return fail(400, { message: 'A project is required.' });
		const { user, project } = await requireProjectAccess(locals, projectId);
		const refusal = await deleteProject(locals.supabase, project, user.id);
		if (refusal !== null) return fail(400, { message: refusal });
		return { message: 'Project deleted.' };
	}
};
