import type { SupabaseClient } from '@supabase/supabase-js';
import { payTables } from './payStorage';

/** One filing of a period's figures, before its lines are kept. */
export type PayFiling = { payPeriodId: string; versionNumber: number; note: string; filedBy: string };

/** Keeps a new filing of a period and gives its id; an earlier filing is never touched. */
export async function keepPayFiling(supabase: SupabaseClient, filing: PayFiling): Promise<string> {
	const { data, error } = await supabase
		.from(payTables.versions)
		.insert({ pay_period_id: filing.payPeriodId, version_number: filing.versionNumber, note: filing.note, filed_by: filing.filedBy })
		.select('id')
		.single();
	if (error) throw error;
	return String(data.id);
}
