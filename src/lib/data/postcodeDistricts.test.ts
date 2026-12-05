import { describe, expect, it } from 'vitest';
import { compareDistricts, isPostcodeDistrict, readTypedDistricts } from './postcodeDistricts';

const outcodesOf = (text: string) => readTypedDistricts(text).map((district) => district.outcode);

describe('readTypedDistricts', () => {
	it('reads a list of districts, each once, whatever separates them', () => {
		expect(outcodesOf('kt1, KT2; tw10 KT1')).toEqual(['KT1', 'KT2', 'TW10']);
	});

	it('fills a range between two districts of the same letters', () => {
		expect(outcodesOf('KT5 to KT8, SM1')).toEqual(['KT5', 'KT6', 'KT7', 'KT8', 'SM1']);
		expect(outcodesOf('KT9-KT10')).toEqual(['KT9', 'KT10']);
	});

	it('marks only the districts inside a range as coming from it', () => {
		const typed = readTypedDistricts('KT1 to KT3');
		expect(typed.map((district) => district.isFromRange)).toEqual([false, true, false]);
	});

	it('keeps what is not a range as typed, for the validator to name', () => {
		expect(outcodesOf('KT9 to SM2')).toEqual(['KT9 TO SM2']);
		expect(outcodesOf('Kingston')).toEqual(['KINGSTON']);
	});

	it('reads nothing from nothing', () => {
		expect(readTypedDistricts('  ')).toEqual([]);
	});
});

describe('isPostcodeDistrict', () => {
	it('takes an outcode and refuses a full postcode or a word', () => {
		expect(isPostcodeDistrict('KT1')).toBe(true);
		expect(isPostcodeDistrict('EC1A')).toBe(true);
		expect(isPostcodeDistrict('KT1 1EU')).toBe(false);
		expect(isPostcodeDistrict('KINGSTON')).toBe(false);
	});
});

describe('compareDistricts', () => {
	it('puts KT2 before KT10', () => {
		expect(['KT10', 'TW1', 'KT2'].sort(compareDistricts)).toEqual(['KT2', 'KT10', 'TW1']);
	});
});
