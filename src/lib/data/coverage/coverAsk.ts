import { describeStanding, standingOfDistrict, type DistrictCover } from './coverageStanding';
import { isAskedFor } from './coverQueue';

/** What the button on a row of the coverage table asks for: a whole territory when the district is left empty. */
export type CoverAsk = { territoryId: string; outcode: string; label: string };

export const coverAskLabels = { coverNext: 'Cover next', redo: 'Redo' } as const;

export const wholeTerritory = '';

const queuedNote = 'up next';

function labelFor(isCovered: boolean): string {
	return isCovered ? coverAskLabels.redo : coverAskLabels.coverNext;
}

/** A district already asked for has nothing more to ask. */
export function askOfDistrict(territoryId: string, district: DistrictCover & { outcode: string }): CoverAsk | null {
	if (isAskedFor(district)) return null;
	return { territoryId, outcode: district.outcode, label: labelFor(district.coveredAt !== null) };
}

export function askOfTerritory(territoryId: string, districts: DistrictCover[]): CoverAsk | null {
	const isNothingToAsk = districts.length === 0 || districts.every(isAskedFor);
	if (isNothingToAsk) return null;
	const isAllCovered = districts.every((district) => district.coveredAt !== null);
	return { territoryId, outcode: wholeTerritory, label: labelFor(isAllCovered) };
}

/** Where a district's read stands, and that it is up next when it has been asked for. */
export function describeDistrictCover(cover: DistrictCover): string {
	const standing = describeStanding(standingOfDistrict(cover));
	return isAskedFor(cover) ? `${standing} · ${queuedNote}` : standing;
}
