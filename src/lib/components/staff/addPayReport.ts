import { uploadOutcomeStatuses, uploadThroughSignedLink, type SignedUploadActions } from '$lib/components/projects/uploadThroughSignedLink';
import { payLimits } from '$lib/data/staff/pay/payRules';
import { payRefusals } from '$lib/data/staff/pay/payRefusals';

const payReportUploadActions: SignedUploadActions = { grant: '?/grantReport', record: '?/recordReport', idField: 'reportId' };

/** Sends the chosen payroll report to the period; the reason it was not kept, or null when it was. */
export async function addPayReport(form: HTMLFormElement): Promise<string | null> {
	const file = new FormData(form).get('file');
	const isFileChosen = file instanceof File && file.size > 0;
	if (!isFileChosen) return 'Choose the payroll report to keep.';
	if (file.size > payLimits.largestReportBytes) return payRefusals.tooLarge;
	const outcome = await uploadThroughSignedLink(file, payReportUploadActions);
	if (outcome.status === uploadOutcomeStatuses.failed) return outcome.message;
	return null;
}
