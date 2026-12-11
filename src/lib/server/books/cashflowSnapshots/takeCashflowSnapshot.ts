import type { SupabaseClient } from '@supabase/supabase-js';
import { isSnapshotCountingProposed } from '$lib/data/books/cashflow/snapshots/cashflowSnapshot';
import { mondayOf } from '$lib/data/books/cashflow/weeks/forecastWeeks';
import { readCashflowWeeks } from '$lib/server/books/cashflowWeeks/readCashflowWeeks';
import { keepCashflowSnapshot } from './snapshotRecords';

const wholeCompany = null;

/** Takes the thirteen weeks for the whole company as they stand today, unless this week's snapshot is already kept; answers whether it was taken. */
export async function takeCashflowSnapshot(supabase: SupabaseClient, organisationId: string, today: string): Promise<boolean> {
	const asked = { asAt: today, costCentreId: wholeCompany, isCountingProposed: isSnapshotCountingProposed };
	const { grid } = await readCashflowWeeks(supabase, organisationId, asked);
	const snapshot = { weekOf: mondayOf(today), takenOn: today, openingBalance: grid.openingBalance ?? 0, weeks: grid.weeks };
	return keepCashflowSnapshot(supabase, organisationId, snapshot);
}
