import type { SupabaseClient } from '@supabase/supabase-js';
import { isUuid } from '$lib/data/isUuid';
import { parseGrantedUpload } from '$lib/server/storage/grantedUploadRecord';
import { payslipRefusals } from '$lib/data/staff/payslips/payslipRefusals';
import { payslipFileColumns, payslipTables } from './payslipStorage';
import type { GrantedUpload } from '$lib/server/storage/recordArrivedUpload';
import type { OnePayslip } from './readPersonPayslips';

/** The payslip a file is kept beside: its period and its person. */
export type PayslipPlace = { payPeriodId: string; staffMemberId: string };

/** Where the payslip found is kept. */
export const placeOf = ({ member, payslip }: OnePayslip): PayslipPlace => ({ payPeriodId: payslip.payPeriodId, staffMemberId: member.id });

/** A payslip file granted on one payslip, as its upload knows it. */
export type PayslipUpload = GrantedUpload & { filename: string };

/** The file of that id granted on the payslip, arrived or not; else why not. */
export async function findPayslipFile(supabase: SupabaseClient, place: PayslipPlace, fileId: unknown): Promise<PayslipUpload | string> {
	const isFileId = typeof fileId === 'string' && isUuid(fileId);
	if (!isFileId) return payslipRefusals.fileId;
	const { data, error } = await supabase
		.from(payslipTables.files)
		.select(payslipFileColumns)
		.eq('pay_period_id', place.payPeriodId)
		.eq('staff_member_id', place.staffMemberId)
		.eq('id', fileId)
		.maybeSingle();
	if (error) throw error;
	if (data === null) return payslipRefusals.noSuchFile;
	return { ...parseGrantedUpload(data), filename: String(data.filename) };
}
