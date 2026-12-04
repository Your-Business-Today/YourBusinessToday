import { contextFileTypes } from '$lib/data/prospectContext/contextRules';

const pastedScreenshotName = 'pasted-screenshot';
const clipboardPictureName = 'image.png';
const pictureExtension = 'png';

function keptKindOf(file: File): File | null {
	return contextFileTypes.includes(file.type) ? file : null;
}

/** The picture or PDF in what was pasted or dropped, named for what it is when the clipboard gave it no name of its own. */
export function fileCarriedBy(transfer: DataTransfer | null): File | null {
	const [file] = Array.from(transfer?.files ?? []);
	if (file === undefined) return null;
	const kept = keptKindOf(file);
	if (kept === null) return null;
	const isUnnamed = kept.name === '' || kept.name === clipboardPictureName;
	if (!isUnnamed) return kept;
	const extension = kept.type.split('/')[1] ?? pictureExtension;
	return new File([kept], `${pastedScreenshotName}.${extension}`, { type: kept.type });
}
