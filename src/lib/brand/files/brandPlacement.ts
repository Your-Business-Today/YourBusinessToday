import { brandFileSlots, findBrandFileSlot, type BrandFileSlot } from './brandFileSlots';
import { isWholeNumberWithin } from '$lib/data/fieldChecks';
import type { DocumentFileGiven } from '$lib/projectDocuments/projectDocument';

/** Which brand file a document is, and a picture's size in pixels as it was made. */
export type BrandPlacement = { slotKey: string; widthPixels: number | null; heightPixels: number | null };

type Input = Record<string, unknown>;

const megabyte = 1024 * 1024;
const largestSide = 20000;
const shapeTolerance = 0.01;

export const BrandPlacementLimits = { longestSlotKey: 60, largestSide } as const;

/** The brand file the input names, checked against its slot's types, weight, shape and least size; null when it names none. */
export function validateBrandPlacement(input: Input, file: DocumentFileGiven): BrandPlacement | null | string {
	if (input.brandSlot === undefined || input.brandSlot === null || input.brandSlot === '') return null;
	const slot = findBrandFileSlot(String(input.brandSlot));
	if (slot === null) return `brandSlot is one of ${brandFileSlots.map(({ key }) => key).join(', ')}`;
	const fileRefusal = refusalOfFile(slot, file);
	if (fileRefusal !== null) return fileRefusal;
	if (slot.size === null) return { slotKey: slot.key, widthPixels: null, heightPixels: null };
	return validatePictureSize(input, slot);
}

function refusalOfFile(slot: BrandFileSlot, file: DocumentFileGiven): string | null {
	const { fileTypes } = slot;
	const isAnyType = fileTypes.length === 0;
	if (!isAnyType && !fileTypes.includes(file.mimeType)) return `${slot.label} (${slot.platform}) must be ${fileTypes.join(' or ')}`;
	if (slot.largestMegabytes === null) return null;
	const isTooHeavy = file.byteCount > slot.largestMegabytes * megabyte;
	if (isTooHeavy) return `${slot.label} (${slot.platform}) may be at most ${slot.largestMegabytes} MB`;
	return null;
}

function validatePictureSize(input: Input, slot: BrandFileSlot): BrandPlacement | string {
	const size = slot.size as NonNullable<BrandFileSlot['size']>;
	const { widthPixels, heightPixels } = input;
	const isSizeGiven = isWholeNumberWithin(widthPixels, 1, largestSide) && isWholeNumberWithin(heightPixels, 1, largestSide);
	const wanted = `${size.width} × ${size.height} px`;
	if (!isSizeGiven) return `widthPixels and heightPixels are the picture's size, whole numbers up to ${largestSide}; ${slot.label} (${slot.platform}) is ${wanted}`;
	const width = widthPixels as number;
	const height = heightPixels as number;
	const isTooSmall = width < size.width || height < size.height;
	if (isTooSmall) return `${slot.label} (${slot.platform}) is ${wanted}; this picture is ${width} × ${height} px, smaller than that`;
	const shapeDifference = Math.abs(width / height - size.width / size.height) / (size.width / size.height);
	if (shapeDifference > shapeTolerance) return `${slot.label} (${slot.platform}) is ${wanted}; this picture is ${width} × ${height} px, another shape`;
	return { slotKey: slot.key, widthPixels: width, heightPixels: height };
}
