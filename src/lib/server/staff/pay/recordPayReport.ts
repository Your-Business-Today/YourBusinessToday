import type { SupabaseClient } from '@supabase/supabase-js';
import { isUuid } from '$lib/data/isUuid';
import { payRefusals } from '$lib/data/staff/pay/payRefusals';
import { recordArrivedUpload, uploadRecordings } from '$lib/server/storage/recordArrivedUpload';
import type { StaffKeeper } from '../staffRegisterView';
import { openPayRegister } from './payReach';
import { payPeriodGiven } from './payPeriodGiven';
import { findPayReport } from './findPayReport';
import { payReportsBucket, payTables } from './payStorage';

const recordingRefusals: Record<string, string> = {
	[uploadRecordings.notArrived]: 'The file has not arrived yet. Send it to the upload link first, then record it.',
	[uploadRecordings.lapsed]: 'The upload link lapsed before the file arrived. Ask for a new one.',
	[uploadRecordings.alreadyRecorded]: 'That payroll report is already kept on the period.'
};

const home = { bucket: payReportsBucket, table: payTables.reports };

/** A director keeps a payroll report whose file has arrived on its period; null once kept, else why not. */
export async function recordPayReport(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<string | null> {
	const view = await openPayRegister(supabase, keeper);
	if (view === null) return payRefusals.notADirector;
	const period = await payPeriodGiven(supabase, keeper.organisationId, input);
	if (typeof period === 'string') return period;
	const { reportId } = input;
	if (typeof reportId !== 'string' || !isUuid(reportId)) return payRefusals.reportId;
	const upload = await findPayReport(supabase, period.id, reportId);
	if (upload === null) return payRefusals.noSuchReport;
	const recording = await recordArrivedUpload(supabase, home, upload);
	return recordingRefusals[recording.status] ?? null;
}
