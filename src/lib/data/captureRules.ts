import { isUuid } from './isUuid';
import { isWebAddress } from './webAddress';
import { trimmedText } from './trimmedText';

/** The kind of page a screenshot shows. */
export type CapturePageKind = 'linkedin_profile' | 'linkedin_company' | 'website' | 'other';

export const capturePageKinds: CapturePageKind[] = ['linkedin_profile', 'linkedin_company', 'website', 'other'];

export const capturePageKindLabels: Record<CapturePageKind, string> = {
	linkedin_profile: 'LinkedIn profile',
	linkedin_company: 'LinkedIn company page',
	website: 'Website',
	other: 'Other page'
};

/** The limits migration 0307 puts on a capture's columns, stated once for the action and the page. */
export const captureLimits = { longestPageAddress: 2000, longestWhatItShows: 500 } as const;

/** Screenshots, or a page saved as a PDF: what a capture's file may be. */
export const captureFileTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'application/pdf'];

export const captureRefusals = {
	whoItIsAbout: 'Give personId or clientId (or both): the person or the lead the screenshot is about.',
	pageKind: `The pageKind is one of ${capturePageKinds.join(', ')}.`,
	pageAddress: `The pageAddress, where given, is a full web address starting https://, at most ${captureLimits.longestPageAddress} characters.`,
	whatItShows: `whatItShows is one line of 1 to ${captureLimits.longestWhatItShows} characters on what the screenshot shows.`,
	fileType: `A capture is a screenshot or a page saved as a PDF: ${captureFileTypes.join(', ')}.`
} as const;

/** What filing a screenshot takes, checked against the columns it is written to. */
export type CaptureFiling = {
	personId: string | null;
	clientId: string | null;
	pageKind: CapturePageKind;
	pageAddress: string | null;
	whatItShows: string;
};

/** The filing as given, or a sentence naming the field that does not fit. */
export function validateCaptureFiling(input: Record<string, unknown>): CaptureFiling | string {
	const personId = optionalId(input.personId);
	const clientId = optionalId(input.clientId);
	if (personId === undefined || clientId === undefined) return captureRefusals.whoItIsAbout;
	if (personId === null && clientId === null) return captureRefusals.whoItIsAbout;
	const pageKind = capturePageKinds.find((kind) => kind === input.pageKind);
	if (pageKind === undefined) return captureRefusals.pageKind;
	const pageAddress = optionalPageAddress(input.pageAddress);
	if (pageAddress === undefined) return captureRefusals.pageAddress;
	const whatItShows = trimmedText(input.whatItShows);
	if (whatItShows === '' || whatItShows.length > captureLimits.longestWhatItShows) return captureRefusals.whatItShows;
	return { personId, clientId, pageKind, pageAddress, whatItShows };
}

export function isCaptureFileType(mimeType: string): boolean {
	return captureFileTypes.includes(mimeType.toLowerCase());
}

function optionalId(value: unknown): string | null | undefined {
	const id = trimmedText(value);
	if (id === '') return null;
	if (!isUuid(id)) return undefined;
	return id;
}

function optionalPageAddress(value: unknown): string | null | undefined {
	const address = trimmedText(value);
	if (address === '') return null;
	if (address.length > captureLimits.longestPageAddress || !isWebAddress(address)) return undefined;
	return address;
}
