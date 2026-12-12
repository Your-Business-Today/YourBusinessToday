import type { SupabaseClient } from '@supabase/supabase-js';
import { payslipRefusals } from '$lib/data/staff/payslips/payslipRefusals';
import { recordArrivedUpload, uploadRecordings } from '$lib/server/storage/recordArrivedUpload';
import type { StaffKeeper } from '../staffRegisterView';
import { findPayslip } from './readPersonPayslips';
import { findPayslipFile, placeOf } from './findPayslipFile';
import { payslipFilesBucket, payslipTables } from './payslipStorage';

const recordingRefusals: Record<string, string> = {
	[uploadRecordings.notArrived]: 'The file has not arrived yet. Send it to the upload link first, then record it.',
	[uploadRecordings.lapsed]: 'The upload link lapsed before the file arrived. Ask for a new one.',
	[uploadRecordings.alreadyRecorded]: 'That payslip file is already kept.'
};

const home = { bucket: payslipFilesBucket, table: payslipTables.files };

/** A director keeps a payslip file whose file has arrived; null once kept, else why not. */
export async function recordPayslipFile(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<string | null> {
	const found = await findPayslip(supabase, keeper, input);
	if (typeof found === 'string') return found;
	if (!found.isDirector) return payslipRefusals.notADirector;
	const upload = await findPayslipFile(supabase, placeOf(found), input.fileId);
	if (typeof upload === 'string') return upload;
	const recording = await recordArrivedUpload(supabase, home, upload);
	return recordingRefusals[recording.status] ?? null;
}
