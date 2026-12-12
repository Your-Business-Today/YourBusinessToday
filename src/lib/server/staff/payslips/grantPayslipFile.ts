import type { SupabaseClient } from '@supabase/supabase-js';
import { checkNamedFields, checkRequiredWords, isWholeNumberWithin } from '$lib/data/fieldChecks';
import { isChoiceOf } from '$lib/data/choiceOf';
import { payslipLimits as limits, payslipFileTypes } from '$lib/data/staff/payslips/payslipRules';
import { payslipRefusals as refusals } from '$lib/data/staff/payslips/payslipRefusals';
import { safeStorageFilename } from '$lib/server/storage/safeStorageFilename';
import { signUploadLink } from '$lib/server/storage/signUploadLink';
import type { StaffKeeper } from '../staffRegisterView';
import { findPayslip } from './readPersonPayslips';
import { payslipFilesBucket, payslipTables } from './payslipStorage';

/** The link a payslip file is sent to, and the id it is recorded under once it arrives; or why not. */
export type PayslipFileGrant = { fileId: string; uploadUrl: string } | { refusal: string };

type FileGiven = { filename: string; mimeType: string; byteCount: number };

const uploadLinkLifetimeMilliseconds = 2 * 60 * 60 * 1000;

function validateFile(input: Record<string, unknown>): FileGiven | string {
	const checked = checkNamedFields(input, ['filename', 'mimeType', 'byteCount'], {
		filename: (value) => checkRequiredWords(value, limits.filename, refusals.filename),
		mimeType: (value) => (typeof value === 'string' && isChoiceOf(payslipFileTypes, value) ? { value } : { refusal: refusals.mimeType }),
		byteCount: (value) => {
			const byteCount = typeof value === 'string' ? Number(value) : value;
			return isWholeNumberWithin(byteCount, 1, limits.largestFileBytes) ? { value: byteCount } : { refusal: refusals.tooLarge };
		}
	});
	if (typeof checked === 'string') return checked;
	return checked as FileGiven;
}

/** A director describes the payslip PDF for one person's approved payslip, and is given the one link it is sent to. */
export async function grantPayslipFile(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<PayslipFileGrant> {
	const found = await findPayslip(supabase, keeper, input);
	if (typeof found === 'string') return { refusal: found };
	const { member, payslip, isDirector } = found;
	if (!isDirector) return { refusal: refusals.notADirector };
	const given = validateFile(input);
	if (typeof given === 'string') return { refusal: given };
	const fileId = crypto.randomUUID();
	const { period } = payslip;
	const staffMemberId = member.id;
	const storagePath = `${keeper.organisationId}/${period.id}/${staffMemberId}/${fileId}/${safeStorageFilename(given.filename)}`;
	const { error } = await supabase.from(payslipTables.files).insert({
		id: fileId,
		pay_period_id: period.id,
		staff_member_id: staffMemberId,
		filename: given.filename,
		mime_type: given.mimeType,
		storage_path: storagePath,
		expires_at: new Date(Date.now() + uploadLinkLifetimeMilliseconds).toISOString(),
		added_by: keeper.accountId
	});
	if (error) throw error;
	return { fileId, uploadUrl: await signUploadLink(supabase, payslipFilesBucket, storagePath) };
}
