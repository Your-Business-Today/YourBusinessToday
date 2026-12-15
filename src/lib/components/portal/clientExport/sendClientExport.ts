import { clientExportWords } from '$lib/data/clientExport/clientExportWords';
import { businessBrainFileLimits } from '$lib/data/businessBrainFileRules';
import { uploadOutcomeStatuses, uploadThroughSignedLink, type SignedUploadActions } from '$lib/components/projects/uploadThroughSignedLink';

export const clientExportUploadActions: SignedUploadActions = { grant: '?/grantExport', record: '?/recordExport', idField: 'fileId' };

/** Sends the chosen file to the business's own records; the reason it was not kept, or null when it was. */
export async function sendClientExport(form: HTMLFormElement): Promise<string | null> {
	const formData = new FormData(form);
	const file = formData.get('file');
	const isFileChosen = file instanceof File && file.size > 0;
	if (!isFileChosen) return clientExportWords.chooseFile;
	if (file.size > businessBrainFileLimits.largestByteCount) return clientExportWords.tooLarge;
	const outcome = await uploadThroughSignedLink(file, clientExportUploadActions);
	if (outcome.status === uploadOutcomeStatuses.failed) return outcome.message;
	return null;
}
