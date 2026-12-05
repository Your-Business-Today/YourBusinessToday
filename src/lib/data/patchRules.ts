import { isPostcodeDistrict, readTypedDistricts, type TypedDistrict } from './postcodeDistricts';

/** What a territory is made of, as typed: a name over a list of postcode districts, checked by validatePatch before anything is saved. */
export type PatchSeed = { name: string; districts: TypedDistrict[] };

/** The two fields as they arrive from a form or a connector call. */
export type PatchFields = { name: string; districts: string };

export const longestPatchName = 80;
export const mostDistrictsInATerritory = 60;

export const patchNeedsName = 'A territory needs a name.';
export const patchNeedsDistricts = 'A territory needs its postcode districts, such as KT1 to KT3, TW10.';
export const tooManyDistricts = `A territory holds at most ${mostDistrictsInATerritory} postcode districts.`;

export function readPatchSeed(fields: PatchFields): PatchSeed {
	return { name: fields.name.trim(), districts: readTypedDistricts(fields.districts) };
}

/** Why the territory cannot be saved as it stands, or null when every value fits its column. */
export function validatePatch(seed: PatchSeed): string | null {
	const { name, districts } = seed;
	if (name === '') return patchNeedsName;
	if (name.length > longestPatchName) return `The territory name is at most ${longestPatchName} characters.`;
	if (districts.length === 0) return patchNeedsDistricts;
	if (districts.length > mostDistrictsInATerritory) return tooManyDistricts;
	const notADistrict = districts.find((district) => !isPostcodeDistrict(district.outcode));
	if (notADistrict !== undefined) return notADistrictRefusal(notADistrict.outcode);
	return null;
}

export function notADistrictRefusal(typed: string): string {
	return `${typed} is not a postcode district: a district is the first half of a postcode, such as KT1.`;
}
