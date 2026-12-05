import { fail, redirect } from '@sveltejs/kit';
import { askForCover } from './districtCoverWriter';
import { isPostcodeDistrict } from '$lib/data/postcodeDistricts';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { validateRecordId } from '$lib/data/isUuid';
import { wholeTerritory } from '$lib/data/coverage/coverAsk';
import type { StaffFormEvent } from '$lib/server/people/personFormActions';

const territoriesPage = '/clients/patches';
const notADistrict = 'The district must be a postcode district in capitals, such as KT1, or left out for the whole territory.';
const notInTerritory = 'That district is not in that territory.';

/** The Cover next and Redo buttons of the coverage table: the district, or the whole territory, is read before the rest. */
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
		const askedCount = await askForCover(locals.supabase, territoryId, outcode);
		const isNoneAsked = askedCount === 0;
		if (isNoneAsked) return fail(400, { message: notInTerritory });
		redirect(303, territoriesPage);
	}
};
