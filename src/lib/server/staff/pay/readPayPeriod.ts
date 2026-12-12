import type { SupabaseClient } from '@supabase/supabase-js';
import { payTables, periodColumns, reportColumns } from './payStorage';
import { parsePayPeriod, parsePayReport } from './payRecords';
import { readPayLines, readPayFilings } from './readPayVersions';
import type { PayPeriodRecord, PayReport } from '$lib/data/staff/pay/payPeriod';

type Row = Record<string, unknown>;

async function readArrivedReports(supabase: SupabaseClient, periodId: string): Promise<PayReport[]> {
	const { data, error } = await supabase
		.from(payTables.reports)
		.select(reportColumns)
		.eq('pay_period_id', periodId)
		.not('recorded_at', 'is', null)
		.order('added_at', { ascending: false });
	if (error) throw error;
	return (data as unknown as Row[]).map(parsePayReport);
}

/** One period of the organisation with every filing, newest first, each person's lines and its reports; null when it is not theirs. */
export async function readPayPeriod(supabase: SupabaseClient, organisationId: string, periodId: string): Promise<PayPeriodRecord | null> {
	const { data, error } = await supabase
		.from(payTables.periods)
		.select(periodColumns)
		.eq('organisation_id', organisationId)
		.eq('id', periodId)
		.maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	const headings = await readPayFilings(supabase, [periodId]);
	const [lines, reports] = await Promise.all([
		readPayLines(
			supabase,
			headings.map((heading) => heading.id)
		),
		readArrivedReports(supabase, periodId)
	]);
	const versions = headings.map((heading) => ({ ...heading, lines: lines.get(heading.id) ?? [] }));
	return { ...parsePayPeriod(data), versions, reports };
}
