import { DocumentLimits } from '$lib/projectDocuments/documentLimits';
import { brandFilesSection, findBrandFileSlot, type BrandFileSlot } from '$lib/brand/files/brandFileSlots';
import { describeUpload, uploadOutcomeStatuses, uploadThroughSignedLink } from '$lib/components/projects/uploadThroughSignedLink';
import { documentUploadActions } from '$lib/components/projects/documents/addProjectDocument';
import { readPictureSize } from './readPictureSize';
import { validateBrandPlacement } from '$lib/brand/files/brandPlacement';

const { largestByteCount, largestMegabytes } = DocumentLimits;

/** Sends the chosen file as the brand file the form names, checked against its slot first. The reason it was not added, or null when it was. */
export async function addBrandFile(form: HTMLFormElement): Promise<string | null> {
	const formData = new FormData(form);
	const file = formData.get('file');
	const isFileChosen = file instanceof File && file.size > 0;
	if (!isFileChosen) return 'Choose a file to add.';
	if (file.size > largestByteCount) return `That file is too large: a brand file may be at most ${largestMegabytes} MB.`;
	const slot = findBrandFileSlot(String(formData.get('brandSlot') ?? ''));
	if (slot === null) return 'Choose which brand file this is.';
	const pictureFields = await pictureFieldsOf(file, slot);
	const refusal = refusalOf(file, slot, pictureFields);
	if (refusal !== null) return refusal;
	const title = String(formData.get('title') ?? '').trim() || `${slot.platform} ${slot.label}`;
	const summary = String(formData.get('summary') ?? '');
	const described = { title, summary, section: brandFilesSection, brandSlot: slot.key, ...pictureFields };
	const outcome = await uploadThroughSignedLink(file, documentUploadActions, described);
	if (outcome.status === uploadOutcomeStatuses.failed) return outcome.message;
	return null;
}

async function pictureFieldsOf(file: File, slot: BrandFileSlot): Promise<Record<string, string>> {
	if (slot.size === null) return {};
	const size = await readPictureSize(file);
	if (size === null) return {};
	return { widthPixels: `${size.width}`, heightPixels: `${size.height}` };
}

function refusalOf(file: File, slot: BrandFileSlot, pictureFields: Record<string, string>): string | null {
	const upload = describeUpload(file);
	const input = { brandSlot: slot.key, widthPixels: Number(pictureFields.widthPixels), heightPixels: Number(pictureFields.heightPixels) };
	const placement = validateBrandPlacement(input, { filename: upload.filename, mimeType: upload.mimeType, byteCount: file.size });
	if (typeof placement === 'string') return `Not added: ${placement}.`;
	return null;
}
