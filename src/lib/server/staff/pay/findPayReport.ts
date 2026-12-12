import type { SupabaseClient } from '@supabase/supabase-js';
import { parseGrantedUpload } from '$lib/server/storage/grantedUploadRecord';
import type { GrantedUpload } from '$lib/server/storage/recordArrivedUpload';
import { payTables, reportColumns } from './payStorage';

/** A payroll report granted on a period, arrived or not, as its upload knows it; null when it is not on that period. */
export async function findPayReport(
	supabase: SupabaseClient,
	payPeriodId: string,
	reportId: string
): Promise<(GrantedUpload & { filename: string }) | null> {
	const { data, error } = await supabase
		.from(payTables.reports)
		.select(reportColumns)
		.eq('pay_period_id', payPeriodId)
		.eq('id', reportId)
		.maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return { ...parseGrantedUpload(data), filename: String(data.filename) };
}
