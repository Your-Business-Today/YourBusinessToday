import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { payslipFileColumns, payslipTables } from './payslipStorage';
import type { PayslipFile } from '$lib/data/staff/payslips/payslip';

type Row = Record<string, unknown>;

function parsePayslipFile(row: Row): PayslipFile {
	return { id: String(row.id), filename: String(row.filename), byteCount: Number(row.byte_count ?? 0), recordedAt: String(row.recorded_at) };
}

/** The newest payslip file that arrived for the person in each period: read oldest first, so each newer one takes its place. */
export async function newestFilesByPeriod(supabase: SupabaseClient, staffMemberId: string): Promise<Map<string, PayslipFile>> {
	const newest = new Map<string, PayslipFile>();
	const { data, error } = await supabase
		.from(payslipTables.files)
		.select(payslipFileColumns)
		.eq('staff_member_id', staffMemberId)
		.not('recorded_at', 'is', null)
		.order('added_at', { ascending: true });
	if (isSchemaNotYetMigrated(error)) return newest;
	if (error) throw error;
	for (const row of data as unknown as Row[]) {
		newest.set(String(row.pay_period_id), parsePayslipFile(row));
	}
	return newest;
}

/** When the person was told of each filing, by the filing's id. */
export async function noticesByFiling(supabase: SupabaseClient, staffMemberId: string): Promise<Map<string, string>> {
	const told = new Map<string, string>();
	const { data, error } = await supabase.from(payslipTables.notices).select('version_id, sent_at').eq('staff_member_id', staffMemberId);
	if (isSchemaNotYetMigrated(error)) return told;
	if (error) throw error;
	for (const row of data as unknown as Row[]) told.set(String(row.version_id), String(row.sent_at));
	return told;
}
