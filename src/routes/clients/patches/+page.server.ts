import { coverFormActions } from '$lib/server/coverage/coverFormActions';
import { parseRadiusMiles } from '$lib/data/mapRadii';
import { patchFormActions } from '$lib/server/patches/patchFormActions';
import { readTerritoryCoverage } from '$lib/server/coverage/readTerritoryCoverage';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { suggestDistricts, type DistrictSearch, type DistrictSuggestion } from '$lib/server/patches/suggestDistricts';
import type { Actions, PageServerLoad } from './$types';

const placeNotFound = 'No town or postcode of that name was found — check it, or type the districts yourself.';

export const load: PageServerLoad = async ({ locals, url }) => {
	await requireStaff(locals);
	const place = (url.searchParams.get('around') ?? '').trim();
	const search = { place, radiusMiles: parseRadiusMiles(url.searchParams.get('radius')) };
	const [coverage, suggestion] = await Promise.all([readTerritoryCoverage(locals.supabase), place === '' ? null : suggestOrNull(locals.supabase, search)]);
	const isPlaceUnknown = place !== '' && suggestion === null;
	return { coverage, search, suggestion, notice: isPlaceUnknown ? placeNotFound : null };
};

/** postcodes.io being unreachable costs the suggestion, never the page. */
async function suggestOrNull(supabase: App.Locals['supabase'], search: DistrictSearch): Promise<DistrictSuggestion | null> {
	try {
		return await suggestDistricts(supabase, search);
	} catch (failure) {
		console.error('District suggestion failed', failure);
		return null;
	}
}

export const actions: Actions = { ...patchFormActions, ...coverFormActions };
