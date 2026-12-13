import { fail } from '@sveltejs/kit';
import { parseProjectDetailsForm } from '$lib/server/projects/projectDetailsForm';
import { saveProjectDetails } from '$lib/server/projects/saveProjectDetails';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { makeReferenceOfType } from '$lib/server/projectTypes/projectTypeCommands';
import { readProjectTypeStanding } from '$lib/server/projectTypes/projectTypeStanding';
import { onlyStaffChooseReference } from '$lib/data/projectTypes/projectTypeWords';
import type { Actions } from './$types';

export const projectActions = {
	updateProject: async ({ locals, params, request }) => {
		const { project } = await requireProjectAccess(locals, params.projectId);
		const formData = await request.formData();
		const edit = parseProjectDetailsForm(formData);
		if ('refusal' in edit) return fail(400, { message: edit.refusal });
		const { update } = edit;
		const saveRefusal = await saveProjectDetails(locals, project, update, formData);
		if (saveRefusal !== null) return fail(400, { message: saveRefusal });
		return { message: `Project "${update.name}" saved.` };
	},
	makeTypeReference: async ({ locals, params }) => {
		const { project } = await requireProjectAccess(locals, params.projectId);
		const { canChooseTypeReference } = await readProjectTypeStanding(locals);
		if (!canChooseTypeReference) return fail(403, { message: onlyStaffChooseReference });
		const refusal = await makeReferenceOfType(locals.supabase, project);
		if (refusal !== null) return fail(400, { message: refusal });
		return { message: `${project.name} is now the reference of its type.` };
	}
} satisfies Actions;
