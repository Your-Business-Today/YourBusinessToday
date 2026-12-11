import type { SupabaseClient } from '@supabase/supabase-js';
import type { CashflowSnapshot } from '$lib/data/books/cashflow/snapshots/cashflowSnapshot';
import type { CashflowWeek } from '$lib/data/books/cashflow/weeks/cashflowWeeks';
import { validateRecordId } from '$lib/data/isUuid';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const cashflowSnapshotsTable = 'books_cashflow_snapshots';

const onePerWeek = 'organisation_id,week_of';
const snapshotColumns = 'id, week_of, taken_on, opening_balance, weeks';

type SnapshotRow = { id: string; week_of: string; taken_on: string; opening_balance: number | string; weeks: CashflowWeek[] };

const fromSnapshotRow = (row: SnapshotRow): CashflowSnapshot => ({
	id: row.id,
	weekOf: row.week_of,
	takenOn: row.taken_on,
	openingBalance: Number(row.opening_balance),
	weeks: row.weeks
});

/** Every snapshot the organisation's books keep, latest first; none before 0350 has run. */
export async function findCashflowSnapshots(supabase: SupabaseClient, organisationId: string): Promise<CashflowSnapshot[]> {
	const { data, error } = await supabase.from(cashflowSnapshotsTable).select(snapshotColumns).eq('organisation_id', organisationId).order('week_of', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data as SnapshotRow[]).map(fromSnapshotRow);
}

/** The organisation's snapshot with that id, or a refusal naming where they are listed. */
export async function findCashflowSnapshot(supabase: SupabaseClient, organisationId: string, snapshotId: unknown): Promise<CashflowSnapshot> {
	const id = String(snapshotId ?? '');
	refuseWhen(validateRecordId('snapshotId', id));
	const { data, error } = await supabase.from(cashflowSnapshotsTable).select(snapshotColumns).eq('organisation_id', organisationId).eq('id', id).maybeSingle();
	if (error !== null) throw error;
	if (data === null) throw new BooksRefusal(`No cashflow snapshot ${id} is in this organisation's books; list_cashflow_snapshots lists them.`);
	return fromSnapshotRow(data as SnapshotRow);
}

/** Keeps the week's snapshot unless one is already kept for that week, which stays as it stood; answers whether this one was kept. */
export async function keepCashflowSnapshot(supabase: SupabaseClient, organisationId: string, snapshot: Omit<CashflowSnapshot, 'id'>): Promise<boolean> {
	const row = { organisation_id: organisationId, week_of: snapshot.weekOf, taken_on: snapshot.takenOn, opening_balance: snapshot.openingBalance, weeks: snapshot.weeks };
	const { data, error } = await supabase.from(cashflowSnapshotsTable).upsert(row, { onConflict: onePerWeek, ignoreDuplicates: true }).select('id');
	if (error !== null) throw error;
	return (data as { id: string }[]).length > 0;
}
