import type { SupabaseClient } from '@supabase/supabase-js';
import { lineColumns, payTables, versionColumns } from './payStorage';
import { parsePayLine } from './payRecords';
import type { PayVersion } from '$lib/data/staff/pay/payPeriod';
import type { PayLine } from '$lib/data/staff/pay/payFigures';

type Row = Record<string, unknown>;

/** A filing of a period, before its lines are read. */
export type PayVersionHeading = Omit<PayVersion, 'lines'> & { payPeriodId: string };

async function approvalsOf(supabase: SupabaseClient, versionIds: string[]): Promise<Map<string, string>> {
	const approvals = new Map<string, string>();
	if (versionIds.length === 0) return approvals;
	const { data, error } = await supabase.from(payTables.approvals).select('version_id, approved_at').in('version_id', versionIds);
	if (error) throw error;
	for (const row of data as unknown as Row[]) approvals.set(String(row.version_id), String(row.approved_at));
	return approvals;
}

/** Every filing of the periods named, newest first, each with its approval, if any. */
export async function readPayFilings(supabase: SupabaseClient, periodIds: string[]): Promise<PayVersionHeading[]> {
	if (periodIds.length === 0) return [];
	const { data, error } = await supabase
		.from(payTables.versions)
		.select(versionColumns)
		.in('pay_period_id', periodIds)
		.order('version_number', { ascending: false });
	if (error) throw error;
	const rows = data as unknown as Row[];
	const approvals = await approvalsOf(
		supabase,
		rows.map((row) => String(row.id))
	);
	return rows.map((row) => ({
		id: String(row.id),
		payPeriodId: String(row.pay_period_id),
		versionNumber: Number(row.version_number),
		note: String(row.note ?? ''),
		filedAt: String(row.filed_at),
		approvedAt: approvals.get(String(row.id)) ?? null
	}));
}

/** Each person's line in the filings named. */
export async function readPayLines(supabase: SupabaseClient, versionIds: string[]): Promise<Map<string, PayLine[]>> {
	const byVersion = new Map<string, PayLine[]>();
	if (versionIds.length === 0) return byVersion;
	const { data, error } = await supabase.from(payTables.lines).select(lineColumns).in('version_id', versionIds);
	if (error) throw error;
	for (const row of data as unknown as Row[]) {
		const versionId = String(row.version_id);
		byVersion.set(versionId, [...(byVersion.get(versionId) ?? []), parsePayLine(row)]);
	}
	return byVersion;
}
