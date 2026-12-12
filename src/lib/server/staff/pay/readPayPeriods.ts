import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { payStandingOf, type PayPeriod, type PayStanding } from '$lib/data/staff/pay/payPeriod';
import { payTables, periodColumns } from './payStorage';
import { parsePayPeriod } from './payRecords';
import { readPayFilings } from './readPayVersions';

type Row = Record<string, unknown>;

/** A period in the list: its days and where it stands. */
export type PayPeriodListed = PayPeriod & { standing: PayStanding; versionCount: number };

/** Every pay period of the organisation, latest first, with where each stands. */
export async function readPayPeriods(supabase: SupabaseClient, organisationId: string): Promise<PayPeriodListed[]> {
	const { data, error } = await supabase
		.from(payTables.periods)
		.select(periodColumns)
		.eq('organisation_id', organisationId)
		.order('first_day', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const periods = (data as unknown as Row[]).map(parsePayPeriod);
	const versions = await readPayFilings(
		supabase,
		periods.map((period) => period.id)
	);
	return periods.map((period) => {
		const theirs = versions.filter((version) => version.payPeriodId === period.id);
		return { ...period, standing: payStandingOf(theirs), versionCount: theirs.length };
	});
}
