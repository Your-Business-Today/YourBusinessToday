import { describePlace } from './readingOrder';
import { describeStanding, standingOfDistrict, type DistrictCover } from './coverageStanding';
import { isAwaitingCover } from './coverQueue';

/** What the button on a row of the coverage table asks for: a whole territory when the district is left empty. */
export type CoverAsk = { territoryId: string; outcode: string; label: string };

export const coverAskLabels = { coverNext: 'Cover next', redo: 'Redo' } as const;

export const wholeTerritory = '';

/** A district still to read is brought to the top of the reading order; one that is covered is read again. */
function labelFor(isRead: boolean): string {
	return isRead ? coverAskLabels.redo : coverAskLabels.coverNext;
}

export function askOfDistrict(territoryId: string, district: DistrictCover & { outcode: string }): CoverAsk {
	return { territoryId, outcode: district.outcode, label: labelFor(!isAwaitingCover(district)) };
}

export function askOfTerritory(territoryId: string, districts: DistrictCover[]): CoverAsk | null {
	if (districts.length === 0) return null;
	const isAllRead = districts.every((district) => !isAwaitingCover(district));
	return { territoryId, outcode: wholeTerritory, label: labelFor(isAllRead) };
}

/** Where a district's read stands: the place it holds in the reading order while it waits, or when it was covered. */
export function describeDistrictCover(cover: DistrictCover, place: number | null): string {
	return place === null ? describeStanding(standingOfDistrict(cover)) : describePlace(place);
}
