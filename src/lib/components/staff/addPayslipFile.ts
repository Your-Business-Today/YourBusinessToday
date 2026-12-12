import { uploadOutcomeStatuses, uploadThroughSignedLink, type SignedUploadActions } from '$lib/components/projects/uploadThroughSignedLink';
import { payslipLimits } from '$lib/data/staff/payslips/payslipRules';
import { payslipRefusals } from '$lib/data/staff/payslips/payslipRefusals';

const payslipUploadActions: SignedUploadActions = { grant: '?/grantPayslip', record: '?/recordPayslip', idField: 'fileId' };

/** Sends the chosen payslip PDF to the payslip; the reason it was not kept, or null when it was. */
export async function addPayslipFile(form: HTMLFormElement): Promise<string | null> {
	const file = new FormData(form).get('file');
	const isFileChosen = file instanceof File && file.size > 0;
	if (!isFileChosen) return 'Choose the payslip PDF to keep.';
	if (file.size > payslipLimits.largestFileBytes) return payslipRefusals.tooLarge;
	const outcome = await uploadThroughSignedLink(file, payslipUploadActions);
	if (outcome.status === uploadOutcomeStatuses.failed) return outcome.message;
	return null;
}
