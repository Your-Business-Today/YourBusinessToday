import { fail, redirect } from '@sveltejs/kit';
import { askForCover } from './districtCoverWriter';
import { isPostcodeDistrict } from '$lib/data/postcodeDistricts';
import { moveDistrictToPlace, moveDistrictsToTop } from './moveInReadingOrder';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { validateRecordId } from '$lib/data/isUuid';
import { wholeTerritory } from '$lib/data/coverage/coverAsk';
import type { StaffFormEvent } from '$lib/server/people/personFormActions';

const territoriesPage = '/clients/patches';
const notADistrict = 'The district must be a postcode district in capitals, such as KT1, or left out for the whole territory.';
const notOneDistrict = 'The district must be a postcode district in capitals, such as KT1.';
const notInTerritory = 'That district is not in that territory.';

/** The buttons of the Territories page that set what is read next: Cover next and Redo on the coverage table, and the moves of the reading order. */
export const coverFormActions = {
	askForCover: async ({ locals, request }: StaffFormEvent) => {
		await requireStaff(locals);
		const formData = await request.formData();
		const territoryId = String(formData.get('territoryId') ?? '');
		const outcode = String(formData.get('outcode') ?? '');
		const idRefusal = validateRecordId('territory', territoryId);
		if (idRefusal !== null) return fail(400, { message: idRefusal });
		const isDistrictFitting = outcode === wholeTerritory || isPostcodeDistrict(outcode);
		if (!isDistrictFitting) return fail(400, { message: notADistrict });
		const asked = await askForCover(locals.supabase, territoryId, outcode);
		const isNoneAsked = asked.length === 0;
		if (isNoneAsked) return fail(400, { message: notInTerritory });
		await moveDistrictsToTop(locals.supabase, asked);
		redirect(303, territoriesPage);
	},
	moveInReadingOrder: async ({ locals, request }: StaffFormEvent) => {
		await requireStaff(locals);
		const formData = await request.formData();
		const outcode = String(formData.get('outcode') ?? '');
		if (!isPostcodeDistrict(outcode)) return fail(400, { message: notOneDistrict });
		const refusal = await moveDistrictToPlace(locals.supabase, outcode, String(formData.get('place') ?? ''));
		if (refusal !== null) return fail(400, { message: refusal });
		redirect(303, territoriesPage);
	}
};
