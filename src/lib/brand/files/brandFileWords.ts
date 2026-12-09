import type { BrandFileSlot } from './brandFileSlots';

const typeWords: Record<string, string> = {
	'image/png': 'PNG',
	'image/jpeg': 'JPEG',
	'image/gif': 'GIF',
	'image/svg+xml': 'SVG',
	'application/pdf': 'PDF',
	'application/zip': 'ZIP',
	'application/x-zip-compressed': 'ZIP'
};

const anyDocument = 'Any document';
const anySize = 'Any size';
const noLimitStated = 'Up to 25 MB';

/** The size a slot's picture is made at, in words. */
export function slotSizeWords(slot: BrandFileSlot): string {
	const { size } = slot;
	if (size === null) return anySize;
	return `${size.width} × ${size.height} px`;
}

/** The types a slot's file may be, in words. */
export function slotTypeWords(slot: BrandFileSlot): string {
	const { fileTypes } = slot;
	if (fileTypes.length === 0) return anyDocument;
	return [...new Set(fileTypes.map((type) => typeWords[type] ?? type))].join(', ');
}

/** The most a slot's file may weigh, in words. */
export function slotWeightWords(slot: BrandFileSlot): string {
	if (slot.largestMegabytes === null) return noLimitStated;
	return `Up to ${slot.largestMegabytes} MB`;
}

/** A slot as a choice in the form: where it is used, what it is and its size. */
export function slotChoiceWords(slot: BrandFileSlot): string {
	return `${slot.platform}: ${slot.label} (${slotSizeWords(slot)}; ${slotTypeWords(slot)})`;
}

/** A picture's size as made, in words; nothing for a file that is not a picture. */
export function madeSizeWords(widthPixels: number | null, heightPixels: number | null): string {
	if (widthPixels === null || heightPixels === null) return '';
	return `${widthPixels} × ${heightPixels} px`;
}
