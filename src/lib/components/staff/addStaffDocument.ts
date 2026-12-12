import { uploadOutcomeStatuses, uploadThroughSignedLink, type SignedUploadActions } from '$lib/components/projects/uploadThroughSignedLink';
import { describedAs } from '$lib/components/projects/describedFormFields';
import { staffLimits } from '$lib/data/staff/staffRules';
import { staffDocumentRefusals } from '$lib/data/staff/staffRefusals';

export const staffDocumentUploadActions: SignedUploadActions = {
	grant: '?/grantDocument',
	record: '?/recordDocument',
	idField: 'documentId'
};

const describedFields = ['kind', 'title'];

/** Sends the chosen file with what the form says of it; the reason it was not kept, or null when it was. */
export async function addStaffDocument(form: HTMLFormElement): Promise<string | null> {
	const formData = new FormData(form);
	const file = formData.get('file');
	const isFileChosen = file instanceof File && file.size > 0;
	if (!isFileChosen) return 'Choose a file to keep on the record.';
	if (file.size > staffLimits.largestDocumentBytes) return staffDocumentRefusals.tooLarge;
	const outcome = await uploadThroughSignedLink(file, staffDocumentUploadActions, describedAs(formData, describedFields));
	if (outcome.status === uploadOutcomeStatuses.failed) return outcome.message;
	return null;
}
