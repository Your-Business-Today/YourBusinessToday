import type { SupabaseClient } from '@supabase/supabase-js';
import { isUuid } from '$lib/data/isUuid';
import { payRefusals } from '$lib/data/staff/pay/payRefusals';
import { signFetchLink } from '$lib/server/storage/signFetchLink';
import type { StaffKeeper } from '../staffRegisterView';
import { openPayRegister } from './payReach';
import { payPeriodGiven } from './payPeriodGiven';
import { findPayReport } from './findPayReport';
import { payReportsBucket } from './payStorage';

/** A short-lived link to a period's payroll report, for a director; or why not. */
export async function payReportLink(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	input: Record<string, unknown>
): Promise<{ link: string } | { refusal: string }> {
	const view = await openPayRegister(supabase, keeper);
	if (view === null) return { refusal: payRefusals.notADirector };
	const period = await payPeriodGiven(supabase, keeper.organisationId, input);
	if (typeof period === 'string') return { refusal: period };
	const { reportId } = input;
	if (typeof reportId !== 'string' || !isUuid(reportId)) return { refusal: payRefusals.reportId };
	const upload = await findPayReport(supabase, period.id, reportId);
	const hasArrived = upload !== null && upload.recordedAt !== null;
	if (!hasArrived) return { refusal: payRefusals.noSuchReport };
	return { link: await signFetchLink(supabase, payReportsBucket, { storagePath: upload.storagePath, filename: upload.filename }) };
}
