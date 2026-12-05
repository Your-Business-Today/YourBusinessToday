/** A postcode district as it is typed into a territory: the outcode, and whether it was named or fell inside a range. */
export type TypedDistrict = { outcode: string; isFromRange: boolean };

const districtPattern = /^[A-Z]{1,2}\d[A-Z\d]?$/;
const numberedDistrictPattern = /^([A-Z]{1,2})(\d{1,2})$/;
const rangePattern = /^(\S+)\s*(?:TO|-|–)\s*(\S+)$/;
const listSeparator = /[,;\n]+/;
const whitespace = /\s+/;

export function isPostcodeDistrict(text: string): boolean {
	return districtPattern.test(text);
}

/**
 * The districts in what was typed, such as "KT1 to KT9, TW10": each once, in the order typed. A range runs between two
 * districts of the same letters. Anything that is not a district is kept as typed, for the validator to refuse by name.
 */
export function readTypedDistricts(text: string): TypedDistrict[] {
	const parts = text.toUpperCase().split(listSeparator).map((part) => part.trim()).filter((part) => part !== '');
	const typed = parts.flatMap(districtsOfPart);
	const outcodes = typed.map((district) => district.outcode);
	return typed.filter((district, position) => outcodes.indexOf(district.outcode) === position);
}

function districtsOfPart(part: string): TypedDistrict[] {
	const range = rangePattern.exec(part);
	if (range === null) return namedDistricts(part);
	const [, from, to] = range;
	return districtsBetween(from ?? '', to ?? '') ?? [namedDistrict(part)];
}

function namedDistricts(part: string): TypedDistrict[] {
	return part.split(whitespace).map(namedDistrict);
}

function namedDistrict(outcode: string): TypedDistrict {
	return { outcode, isFromRange: false };
}

/** Every numbered district from one to the other, or null when the two are not numbered districts of the same letters. */
function districtsBetween(from: string, to: string): TypedDistrict[] | null {
	const first = numberedDistrictPattern.exec(from);
	const last = numberedDistrictPattern.exec(to);
	if (first === null || last === null || first[1] !== last[1]) return null;
	const firstNumber = Number(first[2]);
	const lastNumber = Number(last[2]);
	if (lastNumber < firstNumber) return null;
	const numbers = Array.from({ length: lastNumber - firstNumber + 1 }, (_, index) => firstNumber + index);
	const isEnd = (number: number) => number === firstNumber || number === lastNumber;
	return numbers.map((number) => ({ outcode: `${first[1]}${number}`, isFromRange: !isEnd(number) }));
}

/** Districts as a territory lists them: letters first, then the number, so KT2 comes before KT10. */
export function compareDistricts(first: string, second: string): number {
	return first.localeCompare(second, 'en-GB', { numeric: true });
}
