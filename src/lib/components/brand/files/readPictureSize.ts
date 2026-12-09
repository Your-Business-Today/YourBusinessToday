import type { PictureSize } from '$lib/brand/files/brandFileSlots';

/** The size a picture was made at, as the browser draws it; null for a file it cannot draw. */
export function readPictureSize(file: File): Promise<PictureSize | null> {
	const address = URL.createObjectURL(file);
	const picture = new Image();
	return new Promise((resolve) => {
		const finish = (size: PictureSize | null) => {
			URL.revokeObjectURL(address);
			resolve(size);
		};
		picture.onload = () => finish({ width: picture.naturalWidth, height: picture.naturalHeight });
		picture.onerror = () => finish(null);
		picture.src = address;
	});
}
