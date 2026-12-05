import { describe, expect, it } from 'vitest';
import { longestPatchName, mostDistrictsInATerritory, patchNeedsDistricts, patchNeedsName, readPatchSeed, tooManyDistricts, validatePatch } from './patchRules';

const kingston = { name: ' Kingston ', districts: 'kt1 to kt3, tw10' };

describe('readPatchSeed', () => {
	it('trims the name and reads the districts typed, ranges filled', () => {
		const seed = readPatchSeed(kingston);
		expect(seed.name).toBe('Kingston');
		expect(seed.districts.map((district) => district.outcode)).toEqual(['KT1', 'KT2', 'KT3', 'TW10']);
	});
});

describe('validatePatch', () => {
	it('passes a territory whose values fit their columns', () => {
		expect(validatePatch(readPatchSeed(kingston))).toBeNull();
	});

	it('refuses a missing or overlong name', () => {
		expect(validatePatch(readPatchSeed({ ...kingston, name: ' ' }))).toBe(patchNeedsName);
		const tooLong = 'K'.repeat(longestPatchName + 1);
		expect(validatePatch(readPatchSeed({ ...kingston, name: tooLong }))).toContain(String(longestPatchName));
	});

	it('refuses a territory with no districts, with too many, or with something that is not one', () => {
		expect(validatePatch(readPatchSeed({ ...kingston, districts: '' }))).toBe(patchNeedsDistricts);
		const tooMany = `B1 to B${mostDistrictsInATerritory + 1}`;
		expect(validatePatch(readPatchSeed({ ...kingston, districts: tooMany }))).toBe(tooManyDistricts);
		expect(validatePatch(readPatchSeed({ ...kingston, districts: 'KT1, Surbiton' }))).toContain('SURBITON is not a postcode district');
	});
});
