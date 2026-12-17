import { describe, expect, it } from 'vitest';
import { isPastTheEnd, mostCharactersPerPart, partOf, readCharacterCount } from './transcriptPart';

const text = 'abcdefghij';

describe('partOf', () => {
	it('hands over the stretch asked for and where the next one starts', () => {
		expect(partOf(text, 2, 3)).toEqual({ offset: 2, text: 'cde', nextOffset: 5, totalLength: 10 });
	});

	it('says there is no next part when the stretch reaches the end', () => {
		expect(partOf(text, 8, 5)).toEqual({ offset: 8, text: 'ij', nextOffset: null, totalLength: 10 });
		expect(partOf(text, 0, mostCharactersPerPart).nextOffset).toBeNull();
	});
});

describe('readCharacterCount', () => {
	it('reads a whole number from the least, and the fallback when left out', () => {
		expect(readCharacterCount(undefined, 0, 7)).toBe(7);
		expect(readCharacterCount('', 0, 7)).toBe(7);
		expect(readCharacterCount(0, 0, 7)).toBe(0);
		expect(readCharacterCount('12', 1, 7)).toBe(12);
	});

	it('refuses a fraction, a word or a number below the least', () => {
		expect(readCharacterCount(1.5, 0, 7)).toBeNull();
		expect(readCharacterCount('many', 0, 7)).toBeNull();
		expect(readCharacterCount(0, 1, 7)).toBeNull();
	});
});

describe('isPastTheEnd', () => {
	it('is past the end from the last character on, but never at the start', () => {
		expect(isPastTheEnd(text, 10)).toBe(true);
		expect(isPastTheEnd(text, 9)).toBe(false);
		expect(isPastTheEnd('', 0)).toBe(false);
	});
});
