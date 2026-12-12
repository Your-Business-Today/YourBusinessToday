/** Where in Your Business Today a missing detail is added. */
export const missingDetailPlaces = { details: "the organisation's Details page", recordKinds: 'the privacy notice’s record kinds' } as const;

export type MissingDetailPlace = (typeof missingDetailPlaces)[keyof typeof missingDetailPlaces];

/** A detail the notice needs and the organisation does not hold: named in the text where it would otherwise guess. */
export type MissingDetail = { label: string; place: MissingDetailPlace };

/** The value as held, or the marker naming what is missing and where to add it; the miss is noted. */
export function heldOrMissing(value: string, missing: MissingDetail, misses: MissingDetail[]): string {
	if (value.trim() !== '') return value.trim();
	misses.push(missing);
	return `**[Missing: ${missing.label}. Add it on ${missing.place}.]**`;
}
