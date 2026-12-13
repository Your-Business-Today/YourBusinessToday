import { fail } from '@sveltejs/kit';
import { onlyOwnerMakesKey } from '$lib/components/projectErrors/errorLogWords';
import { makeProjectErrorKey } from '$lib/server/projectErrors/projectErrorKeys';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions } from './$types';

const forbidden = 403;

export const errorKeyActions = {
	makeErrorKey: async ({ locals, params }) => {
		const { project, isOwner, user } = await requireProjectAccess(locals, params.projectId);
		if (!isOwner) return fail(forbidden, { message: onlyOwnerMakesKey });
		const madeKey = await makeProjectErrorKey(supabaseServiceClient(), project.id, user.id);
		return { madeKey };
	}
} satisfies Actions;
