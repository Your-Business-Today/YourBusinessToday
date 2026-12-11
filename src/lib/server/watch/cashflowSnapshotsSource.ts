import type { SupabaseClient } from '@supabase/supabase-js';
import { ukClockAt } from '$lib/data/ukClock';
import { messageOf } from '$lib/server/books/booksStep';
import { findOrganisationsKeepingBooks, type BooksOrganisation } from '$lib/server/books/billingRunOrganisations';
import { takeCashflowSnapshot } from '$lib/server/books/cashflowSnapshots/takeCashflowSnapshot';
import type { WatchOutcome } from './watchRunLog';
import type { WatchSource } from './watchSource';

export const cashflowSnapshotsSourceName = 'cashflow_snapshots';

/** Knocked by a Vercel cron each morning: keeps each organisation's thirteen weeks as they stand, once a week, never rewritten. */
export const cashflowSnapshotsSource: WatchSource = {
	name: cashflowSnapshotsSourceName,
	summary: "keeps each organisation's thirteen-week cashflow forecast as it stands, in the first knock of each week, and never rewrites one",
	run: takeSnapshots
};

type OrganisationSnapshot = { note: string; isTaken: boolean };

async function takeSnapshots(supabase: SupabaseClient): Promise<WatchOutcome> {
	const today = ukClockAt(new Date()).date;
	const organisations = await findOrganisationsKeepingBooks(supabase);
	const taken: OrganisationSnapshot[] = [];
	for (const organisation of organisations) taken.push(await snapshotOrganisation(supabase, organisation, today));
	const note = taken.map((snapshot) => snapshot.note).join(' ');
	const rowsWritten = taken.filter((snapshot) => snapshot.isTaken).length;
	return { rowsWritten, resumeMarker: new Date().toISOString(), note: note || 'No organisation has Accounts switched on.', isFinished: true };
}

/** One organisation's snapshot; a failure is named, and the next organisation still has its snapshot taken. */
async function snapshotOrganisation(supabase: SupabaseClient, organisation: BooksOrganisation, today: string): Promise<OrganisationSnapshot> {
	try {
		const isTaken = await takeCashflowSnapshot(supabase, organisation.id, today);
		return { note: `${organisation.name}: ${isTaken ? 'snapshot taken.' : "this week's snapshot was already kept."}`, isTaken };
	} catch (failure) {
		return { note: `${organisation.name}: no snapshot, ${messageOf(failure)}.`, isTaken: false };
	}
}
