import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { CashflowSnapshot } from '$lib/data/books/cashflow/snapshots/cashflowSnapshot';
import { describeForecastStanding } from '$lib/data/books/cashflow/snapshots/describeCashflowSnapshots';
import { cashflowSnapshotsPathOf } from '$lib/data/books/page/cashflowSnapshotPaths';
import { cashflowSnapshotRowsOf, weekAgainstActualRowsOf, type CashflowSnapshotRow, type WeekAgainstActualRow } from '$lib/data/books/page/cashflowSnapshotRows';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { readForecastAgainstActual } from './readForecastAgainstActual';
import { findCashflowSnapshot } from './snapshotRecords';

const httpNotFound = 404;

/** The forecast against the bank as the pages show it: the finished weeks, how the forecast has done, the snapshots and the way to them. */
export type ForecastAgainstActualOnPage = { finishedWeeks: WeekAgainstActualRow[]; forecastStanding: string; snapshots: CashflowSnapshotRow[]; snapshotsHref: string };

export async function forecastAgainstActualOnPage(supabase: SupabaseClient, organisationId: string, today: string): Promise<ForecastAgainstActualOnPage> {
	const { snapshots, weeks } = await readForecastAgainstActual(supabase, organisationId, today);
	return {
		finishedWeeks: weekAgainstActualRowsOf(organisationId, weeks),
		forecastStanding: describeForecastStanding(weeks),
		snapshots: cashflowSnapshotRowsOf(organisationId, snapshots),
		snapshotsHref: cashflowSnapshotsPathOf(organisationId)
	};
}

/** One snapshot as its page shows it, with the way back to every snapshot, or not found when the books hold no such snapshot. */
export async function readCashflowSnapshotOnPage(supabase: SupabaseClient, organisationId: string, snapshotId: string): Promise<{ snapshot: CashflowSnapshot; snapshotsHref: string }> {
	const snapshot = await findCashflowSnapshot(supabase, organisationId, snapshotId).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpNotFound, 'No such snapshot is in these books.');
		throw failure;
	});
	return { snapshot, snapshotsHref: cashflowSnapshotsPathOf(organisationId) };
}
