import type { PictureType } from '$lib/data/approaches/approachPicture';

/** What a picture's own bytes say it is: its kind and how many pixels wide it was made. */
export type MeasuredPicture = { type: PictureType; width: number };

const pngOpening = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const gifOpening = [0x47, 0x49, 0x46, 0x38];
const jpegOpening = [0xff, 0xd8, 0xff];
const pngHeader = { widthAt: 16, length: 24 } as const;
const gifHeader = { widthAt: 6, length: 10 } as const;
const jpegSegment = { firstAt: 2, marker: 0xff, markerLength: 2, widthAt: 7, headerLength: 9 } as const;
const jpegFrameMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
const isLittleEndian = true;

function opensWith(bytes: Uint8Array, opening: number[]): boolean {
	return opening.every((byte, index) => bytes[index] === byte);
}

/** A JPEG's width sits in its frame segment, found by stepping over the segments before it. */
function jpegWidthOf(view: DataView): number | null {
	let position: number = jpegSegment.firstAt;
	while (position + jpegSegment.headerLength <= view.byteLength) {
		if (view.getUint8(position) !== jpegSegment.marker) return null;
		const segmentKind = view.getUint8(position + 1);
		if (jpegFrameMarkers.has(segmentKind)) return view.getUint16(position + jpegSegment.widthAt);
		position += jpegSegment.markerLength + view.getUint16(position + jpegSegment.markerLength);
	}
	return null;
}

/** Reads a picture's kind and width from its bytes, whatever its name claims; null when it is no PNG, JPEG or GIF. */
export function measurePicture(bytes: Uint8Array): MeasuredPicture | null {
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	const isPng = opensWith(bytes, pngOpening) && bytes.length >= pngHeader.length;
	if (isPng) return { type: 'image/png', width: view.getUint32(pngHeader.widthAt) };
	const isGif = opensWith(bytes, gifOpening) && bytes.length >= gifHeader.length;
	if (isGif) return { type: 'image/gif', width: view.getUint16(gifHeader.widthAt, isLittleEndian) };
	if (!opensWith(bytes, jpegOpening)) return null;
	const width = jpegWidthOf(view);
	return width === null ? null : { type: 'image/jpeg', width };
}
