import { fail } from '@sveltejs/kit';
import { resolveProjectError } from '$lib/server/projectErrors/resolveProjectError';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { trimmedText } from '$lib/data/trimmedText';
import type { Actions } from './$types';

const refusedStatus = 400;

export const resolveErrorActions = {
	resolveError: async ({ locals, params, request }) => {
		const { project, user } = await requireProjectAccess(locals, params.projectId);
		const formData = await request.formData();
		const errorId = trimmedText(formData.get('errorId'));
		const resolution = await resolveProjectError(supabaseServiceClient(), project.id, errorId, user.id);
		if (!resolution.isResolved) return fail(refusedStatus, { message: resolution.message });
		return { message: resolution.message };
	}
} satisfies Actions;
