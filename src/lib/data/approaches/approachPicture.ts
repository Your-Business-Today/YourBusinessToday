import { companyDetails } from '$lib/data/companyDetails';

/**
 * The limits of an approach email's picture (0514), stated once for the doors, the card's form and the migration. A
 * light picture of a modest width keeps the email small, which the inbox providers judge it by.
 */
export const approachPictureLimits = { largestBytes: 204800, narrowest: 200, widest: 1200, longestWords: 200, longestLink: 300 } as const;

/** The widest a picture is drawn in the email, the width of a reading pane; a wider one is drawn down to it. */
export const widestDrawn = 600;

/** The kinds of picture every mail client draws, each with the ending its file is kept under. */
export const pictureEndings = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif' } as const;

export type PictureType = keyof typeof pictureEndings;

export const pictureTypes = Object.keys(pictureEndings) as PictureType[];

/** What a picture shows, in words, and the page of ours it opens. */
export type PictureWording = { words: string; link: string };

/** The one picture an approach email carries: its stored file, how wide it was made, its words and its link. */
export type ApproachPicture = PictureWording & { file: string; width: number };

const pictureFileName = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.(png|jpg|gif)$/;
const securely = 'https:';
const nothingChanged = 'Nothing was changed.';

export const pictureRefusals = {
	type: `The picture must be a PNG, a JPEG or a GIF. ${nothingChanged}`,
	tooLarge: `The picture must be at most ${approachPictureLimits.largestBytes / 1024} KB. ${nothingChanged}`,
	width: `The picture must be from ${approachPictureLimits.narrowest} to ${approachPictureLimits.widest} pixels wide; about ${widestDrawn} is best. ${nothingChanged}`,
	words: `Say what the picture shows, in at most ${approachPictureLimits.longestWords} characters: it is read where pictures are blocked. ${nothingChanged}`,
	link: `The link must be a page on ${companyDetails.websiteUrl}, at most ${approachPictureLimits.longestLink} characters. ${nothingChanged}`,
	file: `There is no such picture: give the picture as grant_approach_picture_upload named it, once its file has been sent. ${nothingChanged}`
} as const;

export function isPictureType(value: string): value is PictureType {
	return value in pictureEndings;
}

export function isPictureFileName(value: string): boolean {
	return pictureFileName.test(value);
}

/** The kind of picture a stored file is, told by its ending. */
export function pictureTypeOf(file: string): PictureType | null {
	return pictureTypes.find((type) => file.endsWith(`.${pictureEndings[type]}`)) ?? null;
}

/** Where on the site a picture is served: the same for everyone it is sent to, so opening it tells us nothing of who did. */
export function picturePathOf(file: string): string {
	return `/approach/picture/${file}`;
}

/** The picture's address as an email carries it. */
export function pictureAddressOf(file: string): string {
	return `${companyDetails.websiteUrl}${picturePathOf(file)}`;
}

function isPageOfOurs(link: string): boolean {
	const page = URL.parse(link);
	if (page === null) return false;
	return page.protocol === securely && page.host === companyDetails.websiteHost && link.startsWith(`${companyDetails.websiteUrl}/`);
}

/** The words and the link as typed or sent, each checked against its column; or the refusal naming the one that does not fit. */
export function readPictureWording(wordsTyped: string, linkTyped: string): PictureWording | string {
	const words = wordsTyped.trim();
	const isWordsFitting = words !== '' && words.length <= approachPictureLimits.longestWords;
	if (!isWordsFitting) return pictureRefusals.words;
	const link = linkTyped.trim();
	const isLinkFitting = link.length <= approachPictureLimits.longestLink && isPageOfOurs(link);
	if (!isLinkFitting) return pictureRefusals.link;
	return { words, link };
}
