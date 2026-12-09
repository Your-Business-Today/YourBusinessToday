/** Where a brand file is used: the brand everywhere, or one platform. */
export const brandFilePlatforms = ['Everywhere', 'X', 'LinkedIn', 'Facebook', 'Instagram', 'YouTube', 'TikTok', 'Bluesky'] as const;

export type BrandFilePlatform = (typeof brandFilePlatforms)[number];

/** The shape and least size a picture is made at, in pixels. */
export type PictureSize = { width: number; height: number };

/** One file a brand keeps: where it is used, what it is, the size it is made at, the types it may be and the most it may weigh. */
export type BrandFileSlot = {
	key: string;
	platform: BrandFilePlatform;
	label: string;
	size: PictureSize | null;
	fileTypes: readonly string[];
	largestMegabytes: number | null;
	note: string;
};

const png = 'image/png';
const jpeg = 'image/jpeg';
const gif = 'image/gif';
const svg = 'image/svg+xml';
const pdf = 'application/pdf';
const zipTypes = ['application/zip', 'application/x-zip-compressed'];
const photo = [jpeg, png];
const photoOrGif = [jpeg, png, gif];
const drawn = [svg, png];

/** The key of the slot for any other brand document, such as guidelines, a tone of voice paper or fonts. */
export const otherBrandDocumentKey = 'other-brand-document';

function slot(key: string, platform: BrandFilePlatform, label: string, size: PictureSize | null, fileTypes: readonly string[], largestMegabytes: number | null, note: string): BrandFileSlot {
	return { key, platform, label, size, fileTypes, largestMegabytes, note };
}

function square(side: number): PictureSize {
	return { width: side, height: side };
}

/**
 * Every file a brand keeps, platform by platform. Sizes and limits are the platforms' own as published or widely
 * reported in December 2026 (LinkedIn's company cover moved from 1128 × 191 to 1512 × 256 in mid 2026).
 */
export const brandFileSlots: BrandFileSlot[] = [
	slot('logo', 'Everywhere', 'Logo, full colour', null, drawn, null, 'SVG, or a PNG at least 2000 px wide on a transparent background'),
	slot('logo-reversed', 'Everywhere', 'Logo for dark backgrounds', null, drawn, null, 'SVG, or a PNG at least 2000 px wide on a transparent background'),
	slot('logo-mark', 'Everywhere', 'Logo mark, the symbol alone', square(1024), drawn, null, 'Square, the mark centred with clear space around it'),
	slot('favicon', 'Everywhere', 'Site icon (favicon)', square(512), drawn, null, 'Square; browsers shrink it to 16 px, so keep it simple'),
	slot('link-preview', 'Everywhere', 'Link preview (Open Graph)', { width: 1200, height: 630 }, photo, 8, 'Shown when a link to the site is shared'),
	slot('brand-sheet', 'Everywhere', 'Brand sheet', null, [pdf], 25, 'One PDF of the colours, type, logo use and voice'),
	slot('social-kit', 'Everywhere', 'Social media kit', null, zipTypes, 25, 'Every platform file in one ZIP, with a read-me saying which goes where'),
	slot('x-profile', 'X', 'Profile picture', square(400), photoOrGif, 2, 'Shown as a circle'),
	slot('x-header', 'X', 'Header', { width: 1500, height: 500 }, photoOrGif, 5, 'The profile picture covers the lower left'),
	slot('linkedin-logo', 'LinkedIn', 'Company page logo', square(400), photo, null, 'Square'),
	slot('linkedin-cover', 'LinkedIn', 'Company page cover', { width: 1512, height: 256 }, photo, 3, 'The logo covers about the first 290 px of the lower half'),
	slot('linkedin-banner', 'LinkedIn', 'Personal profile banner', { width: 1584, height: 396 }, photo, 8, 'The photo covers about the first 360 px of the lower half'),
	slot('facebook-profile', 'Facebook', 'Profile picture', square(320), photo, null, 'Shown as a circle'),
	slot('facebook-cover', 'Facebook', 'Cover photo', { width: 851, height: 315 }, photo, null, 'Phones crop the sides, so keep words in the middle'),
	slot('instagram-profile', 'Instagram', 'Profile picture', square(320), photo, null, 'Shown as a circle'),
	slot('youtube-profile', 'YouTube', 'Profile picture', square(800), photoOrGif, 15, 'Shown as a circle; a GIF may not move'),
	slot('youtube-banner', 'YouTube', 'Channel banner', { width: 2560, height: 1440 }, photo, 6, 'Only the middle 1546 × 423 shows on every device'),
	slot('youtube-thumbnail', 'YouTube', 'Video thumbnail template', { width: 1280, height: 720 }, photo, 2, 'The house style each video’s thumbnail follows'),
	slot('tiktok-profile', 'TikTok', 'Profile picture', square(200), photo, null, 'Shown as a circle'),
	slot('bluesky-avatar', 'Bluesky', 'Avatar', square(1000), photo, 1, 'Shown as a circle'),
	slot('bluesky-banner', 'Bluesky', 'Banner', { width: 3000, height: 1000 }, photo, 1, 'Stored at most 2000 px wide'),
	slot(otherBrandDocumentKey, 'Everywhere', 'Other brand document', null, [], null, 'Anything else: guidelines, fonts, templates; any document type, as many as needed')
];

/** The slot a key names, or null. */
export function findBrandFileSlot(key: string): BrandFileSlot | null {
	return brandFileSlots.find((candidate) => candidate.key === key) ?? null;
}

/** The section of a product's or an organisation's documents its brand files are filed in. */
export const brandFilesSection = 'Brand';
