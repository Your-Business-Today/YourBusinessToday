import { error, fail, redirect } from '@sveltejs/kit';
import { deleteGoal } from '$lib/server/goals/deleteGoal';
import { findTasks } from '$lib/server/support/findTasks';
import { getGoal } from '$lib/server/goals/getGoal';
import { readConfirmedMapOfGoal } from '$lib/server/goals/readConfirmedMapOfGoal';
import { readWorkflowOfGoal } from '$lib/server/goals/readWorkflowOfGoal';
import { getLifecycleSteps } from '$lib/server/lifecycle/getLifecycleSteps';
import { getProject } from '$lib/server/projects/getProject';
import { getPeopleOnProject } from '$lib/server/members/getPeopleOnProject';
import { loadConversation } from '$lib/server/conversations/loadConversation';
import { postMessageFromForm } from '$lib/server/conversations/postMessageFromForm';
import { parseRank } from '$lib/server/ordering/rankInput';
import {
	addParticipantFromForm,
	removeParticipantFromForm
} from '$lib/server/conversations/participantFormActions';
import { readGoalUpdate, updateGoal } from '$lib/server/goals/updateGoal';
import { readGoalHorizon, setGoalHorizon } from '$lib/server/goals/setGoalHorizon';
import { setGoalPriority } from '$lib/server/goals/setGoalPriority';
import { setGoalAutocompleteFromForm } from '$lib/server/autocomplete/setAutocompleteFromForm';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { isStaffMember } from '$lib/server/auth/requireOrganisationAccess';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const { user } = await requireProjectAccess(locals, params.projectId);
	const [goal, project] = await Promise.all([
		getGoal(locals.supabase, params.goalId),
		getProject(locals.supabase, params.projectId)
	]);
	if (goal === null || project === null || goal.projectId !== project.id)
		error(404, 'Goal not found');
	const subject = { goalId: goal.id };
	const [tasks, people, conversation, lifecycleSteps, mapOrigin, workflow] = await Promise.all([
		findTasks(locals.supabase, { projectId: project.id, goalId: goal.id, phrase: '' }),
		getPeopleOnProject(locals.supabase, project.id),
		loadConversation(locals.supabase, subject, user.id),
		getLifecycleSteps(locals.supabase, subject),
		readConfirmedMapOfGoal(goal),
		readWorkflowOfGoal(goal)
	]);
	const canTurnOnAutocomplete = await isStaffMember(locals);
	return { goal, project, tasks, people, lifecycleSteps, canTurnOnAutocomplete, mapOrigin, workflow, ...conversation };
};

export const actions: Actions = {
	saveGoal: async ({ locals, params, request }) => {
		await requireProjectAccess(locals, params.projectId);
		const formData = await request.formData();
		const update = readGoalUpdate(formData);
		if (update === null) return fail(400, { message: 'A goal needs a title.' });
		await updateGoal(locals.supabase, params.goalId, update);
		await setGoalHorizon(locals.supabase, params.goalId, readGoalHorizon(formData));
		const priority = parseRank(formData.get('priority'));
		if (priority !== null) await setGoalPriority(locals.supabase, params.goalId, priority);
		return { message: 'Goal saved.' };
	},
	setGoalAutocomplete: async ({ locals, params, request }) => {
		await requireProjectAccess(locals, params.projectId);
		const formData = await request.formData();
		const isStaff = await isStaffMember(locals);
		return setGoalAutocompleteFromForm(locals.supabase, params.projectId, params.goalId, formData, isStaff);
	},
	postMessage: async ({ locals, params, request }) => {
		const { user } = await requireProjectAccess(locals, params.projectId);
		const subject = { goalId: params.goalId };
		const formData = await request.formData();
		return postMessageFromForm(locals.supabase, params.projectId, subject, user.id, formData);
	},
	addParticipant: async ({ locals, params, request }) => {
		await requireProjectAccess(locals, params.projectId);
		const subject = { goalId: params.goalId };
		return addParticipantFromForm(
			locals.supabase,
			params.projectId,
			subject,
			await request.formData()
		);
	},
	removeParticipant: async ({ locals, params, request }) => {
		await requireProjectAccess(locals, params.projectId);
		const subject = { goalId: params.goalId };
		return removeParticipantFromForm(locals.supabase, subject, await request.formData());
	},
	deleteGoal: async ({ locals, params }) => {
		await requireProjectAccess(locals, params.projectId);
		await deleteGoal(locals.supabase, params.goalId);
		redirect(303, `/projects/${params.projectId}`);
	}
};
