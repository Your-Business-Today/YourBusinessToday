import type { SupabaseClient } from '@supabase/supabase-js';
import { payslipRefusals } from '$lib/data/staff/payslips/payslipRefusals';
import { signFetchLink } from '$lib/server/storage/signFetchLink';
import type { StaffKeeper } from '../staffRegisterView';
import { findPayslip } from './readPersonPayslips';
import { findPayslipFile, placeOf } from './findPayslipFile';
import { payslipFilesBucket } from './payslipStorage';

/** A short-lived link to the payslip PDF kept for one payslip, for the person or a director; or why not. */
export async function payslipFileLink(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	input: Record<string, unknown>
): Promise<{ link: string } | { refusal: string }> {
	const found = await findPayslip(supabase, keeper, input);
	if (typeof found === 'string') return { refusal: found };
	const { file } = found.payslip;
	if (file === null) return { refusal: payslipRefusals.noSuchFile };
	const upload = await findPayslipFile(supabase, placeOf(found), file.id);
	if (typeof upload === 'string') return { refusal: upload };
	return { link: await signFetchLink(supabase, payslipFilesBucket, { storagePath: upload.storagePath, filename: upload.filename }) };
}
