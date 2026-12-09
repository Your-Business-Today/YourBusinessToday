import { BrandPlacementLimits } from '$lib/brand/files/brandPlacement';
import { brandFileSlots } from '$lib/brand/files/brandFileSlots';

const { largestSide } = BrandPlacementLimits;

/** The fields that make a file one of a brand's files: which one, and a picture's size as it was made. */
export const brandPlacementFields = {
	brandSlot: {
		type: 'string',
		enum: brandFileSlots.map(({ key }) => key),
		description:
			'For a brand file only: which one it is, as read_brand_files lists with each one’s size, types and largest weight. ' +
			'It is filed under Brand and checked against them; leave out for any other document'
	},
	widthPixels: { type: 'integer', description: `A brand picture’s width as made, in pixels, up to ${largestSide}; needed for every brand file that has a size` },
	heightPixels: { type: 'integer', description: `A brand picture’s height as made, in pixels, up to ${largestSide}; needed for every brand file that has a size` }
};
