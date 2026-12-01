import { readDay } from '$lib/data/days';
import { validatePublicUrl } from '$lib/server/clients/parsePublicUrl';

/** The limits a pitch step's values are held to before they are written into the client history. */
export const pitchStepLimits = { longestSampleUrl: 2048, longestSentTo: 200 } as const;

export type PitchStepInput = { sampleUrl: string; sentTo: string; day: string };

/** Why the sample's link cannot be kept, or null when it is a public web address within the limit. */
export function validateSampleUrl(sampleUrl: string): string | null {
	if (sampleUrl === '') return 'sampleUrl is the link to the sample site, and it is required.';
	if (sampleUrl.length > pitchStepLimits.longestSampleUrl) return `sampleUrl must be at most ${pitchStepLimits.longestSampleUrl} characters.`;
	return validatePublicUrl('sampleUrl', sampleUrl);
}

export function validateSentTo(sentTo: string): string | null {
	if (sentTo === '') return 'sentTo names who the sample went to, and it is required.';
	if (sentTo.length > pitchStepLimits.longestSentTo) return `sentTo must be at most ${pitchStepLimits.longestSentTo} characters.`;
	return null;
}

/** The day itself when it is a real one written YYYY-MM-DD, else why not. */
export function readPitchDay(field: string, value: string, isRequired: boolean): { day: string } | { refusal: string } {
	const day = readDay(value);
	if (day === undefined) return { refusal: `${field} must be a real day written YYYY-MM-DD.` };
	if (day === null && isRequired) return { refusal: `${field} is required, written YYYY-MM-DD.` };
	return { day: day ?? '' };
}
