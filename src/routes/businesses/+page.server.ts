import { requireUser } from '$lib/server/auth/requireUser';
import { findBusinessProfiles } from '$lib/server/businessProfiles/findBusinessProfiles';
import { businessSearchKeys } from '$lib/data/businessProfiles/businessesPages';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	await requireUser(locals);
	const search = { skill: (url.searchParams.get(businessSearchKeys.skill) ?? '').trim(), place: (url.searchParams.get(businessSearchKeys.place) ?? '').trim() };
	const hasSearched = search.skill !== '' || search.place !== '';
	if (!hasSearched) return { search, found: null, refusal: null };
	const found = await findBusinessProfiles(locals.supabase, search);
	if ('refusal' in found) return { search, found: null, refusal: found.refusal };
	return { search, found, refusal: null };
};
