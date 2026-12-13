import { fail, type Action } from '@sveltejs/kit';
import { addMeAskerFor } from '$lib/server/projects/everyProject/administratorsView';
import { addMeFields } from '$lib/data/addMeToProject';
import { addMeToProject } from '$lib/server/projects/everyProject/addMeToProject';
import { requireUser } from '$lib/server/auth/requireUser';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

const addMe: Action = async ({ locals, request }) => {
	const user = await requireUser(locals);
	const formData = await request.formData();
	const projectId = String(formData.get(addMeFields.projectId) ?? '');
	const asker = await addMeAskerFor(locals, user.id);
	const outcome = await addMeToProject(supabaseServiceClient(), asker, projectId);
	if ('refusal' in outcome) return fail(400, { message: outcome.refusal });
	return { message: `You are now on ${outcome.projectName}.` };
};

export const addMeActions = { addMe };
