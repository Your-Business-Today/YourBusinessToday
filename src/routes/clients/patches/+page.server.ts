import { listPatchesWithCentres } from '$lib/server/patches/listPatchesWithCentres';
import { parseRadiusMiles } from '$lib/data/mapRadii';
import { patchFormActions } from '$lib/server/patches/patchFormActions';
import { readNearPoint } from '$lib/data/nearPoint';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { reverseLookupPostcode } from '$lib/server/postcodes/reverseLookupPostcode';
import { suggestDistricts, type DistrictSearch, type DistrictSuggestion } from '$lib/server/patches/suggestDistricts';
import type { Coordinates } from '$lib/data/distance';
import type { Actions, PageServerLoad } from './$types';

const noPostcodeThere = 'No postcode lies within 20 km of where you clicked — zoom in and click on land, or type a postcode.';
const placeNotFound = 'No town or postcode of that name was found — check it, or type the districts yourself.';

export const load: PageServerLoad = async ({ locals, url }) => {
	await requireStaff(locals);
	const near = readNearPoint(url.searchParams);
	const [patches, clickedPostcode] = await Promise.all([listPatchesWithCentres(locals.supabase), postcodeNear(near)]);
	const place = (url.searchParams.get('around') ?? '').trim() || clickedPostcode;
	const search = { place, radiusMiles: parseRadiusMiles(url.searchParams.get('radius')) };
	const suggestion = place === '' ? null : await suggestOrNull(locals.supabase, search);
	const isClickWithoutPostcode = near !== null && clickedPostcode === '';
	const isPlaceUnknown = place !== '' && suggestion === null;
	const notice = isClickWithoutPostcode ? noPostcodeThere : isPlaceUnknown ? placeNotFound : null;
	return { patches, search, suggestion, notice };
};

/** The postcode under a map click starts the suggestion; postcodes.io being unreachable costs the suggestion, never the page. */
async function postcodeNear(point: Coordinates | null): Promise<string> {
	if (point === null) return '';
	try {
		const location = await reverseLookupPostcode(point);
		return location?.postcode ?? '';
	} catch (failure) {
		console.error('Reverse postcode lookup failed', failure);
		return '';
	}
}

async function suggestOrNull(supabase: App.Locals['supabase'], search: DistrictSearch): Promise<DistrictSuggestion | null> {
	try {
		return await suggestDistricts(supabase, search);
	} catch (failure) {
		console.error('District suggestion failed', failure);
		return null;
	}
}

export const actions: Actions = { ...patchFormActions };
