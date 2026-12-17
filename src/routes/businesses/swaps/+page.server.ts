import { fail } from '@sveltejs/kit';
import { skillSwapFields } from '$lib/data/skillSwaps/skillSwap';
import { readSignedInVisitor } from '$lib/server/businessProfiles/readSignedInVisitor';
import { postSkillSwapAd } from '$lib/server/skillSwaps/postSkillSwapAd';
import { readOpenSkillSwapAds } from '$lib/server/skillSwaps/readSkillSwaps';
import { tradingBusinessesOf } from '$lib/server/skillSwaps/tradingBusinesses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const visitor = await readSignedInVisitor(locals);
	const [ads, tradingBusinesses] = await Promise.all([readOpenSkillSwapAds(locals.supabase), tradingBusinessesOf(locals.supabase, visitor)]);
	return { ads, tradingBusinesses };
};

export const actions = {
	post: async ({ locals, request }) => {
		const visitor = await readSignedInVisitor(locals);
		const given = Object.fromEntries(await request.formData());
		const posted = await postSkillSwapAd(locals.supabase, visitor, String(given[skillSwapFields.organisationId] ?? ''), given);
		if ('refusal' in posted) return fail(400, { message: posted.refusal });
		return {};
	}
} satisfies Actions;
