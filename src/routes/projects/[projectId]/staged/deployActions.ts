import { fail } from '@sveltejs/kit';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { deployStagingNow } from '$lib/server/deployWindows/deployStagingNow';
import { deployRefusalFor, describePromotion } from '$lib/server/deployWindows/promotionSentence';
import { deployWindowOutcomes } from '$lib/data/deployWindow';
import type { Actions } from './$types';

export const deployActions = {
	deployNow: async ({ locals, params }) => {
		const { project } = await requireProjectAccess(locals, params.projectId);
		const refusal = deployRefusalFor(project);
		if (refusal !== null) return fail(400, { message: refusal });
		const promotion = await deployStagingNow(locals.supabase, project);
		if (promotion.outcome === deployWindowOutcomes.failed) return fail(400, { message: promotion.note });
		return { message: describePromotion(promotion) };
	}
} satisfies Actions;
