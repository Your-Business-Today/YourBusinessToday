import { madeSizeWords, slotSizeWords, slotTypeWords, slotWeightWords } from '$lib/brand/files/brandFileWords';
import type { BrandFile } from '$lib/brand/files/brandFile';
import type { BrandFileStanding } from '$lib/brand/files/brandFileStandings';
import type { BrandFilesPage } from '$lib/server/brandFiles/loadBrandFileStandings';

/** Who the files belong to, and whom they fall back to. */
export type BrandFilesHolder = { name: string; fallbackName: string | null; addAction: string; idField: string };

function fileWords(file: BrandFile): string {
	const made = madeSizeWords(file.widthPixels, file.heightPixels);
	return `${file.filename}${made === '' ? '' : `, ${made}`} (documentId ${file.id})`;
}

function standingLine({ slot, own, fallback }: BrandFileStanding, holder: BrandFilesHolder): string {
	const rule = `${slotSizeWords(slot)}; ${slotTypeWords(slot)}; ${slotWeightWords(slot).toLowerCase()}. ${slot.note}.`;
	const kept = keptWords(own, fallback, holder);
	return `- ${slot.platform} · ${slot.label} (brandSlot ${slot.key}): ${rule} Kept: ${kept}`;
}

function keptWords(own: BrandFile | null, fallback: BrandFile | null, holder: BrandFilesHolder): string {
	if (own !== null) return fileWords(own);
	if (fallback !== null) return `none of its own; ${holder.fallbackName}’s is used: ${fileWords(fallback)}`;
	return 'missing';
}

function documentLines(heading: string, files: BrandFile[]): string[] {
	if (files.length === 0) return [];
	return ['', heading, ...files.map((file) => `- ${file.title}: ${fileWords(file)}`)];
}

/** Every brand file of the holder, slot by slot, with the rules each is checked against, and how to add one. */
export function describeBrandFiles(holder: BrandFilesHolder, page: BrandFilesPage): string {
	const fallbackHeading = `${holder.fallbackName}’s other brand documents, read only here:`;
	return [
		`${holder.name}’s brand files, platform by platform. Sizes are the least a picture is made at, in that shape.`,
		...page.slots.map((standing) => standingLine(standing, holder)),
		...documentLines(`${holder.name}’s other brand documents:`, page.otherDocuments),
		...(holder.fallbackName === null ? [] : documentLines(fallbackHeading, page.fallbackDocuments)),
		'',
		`To add one, call ${holder.addAction} with ${holder.idField}, a title, filename, mimeType, byteCount and brandSlot, ` +
			'and widthPixels and heightPixels for every file that has a size; send the file to the uploadUrl it gives, then record it as it says. ' +
			'Any other brand document takes brandSlot other-brand-document. A newer file for a slot takes the older one’s place.'
	].join('\n');
}
