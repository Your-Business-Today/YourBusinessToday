import type { SupabaseClient } from '@supabase/supabase-js';
import { VatObligationStatus, type VatObligation } from '$lib/data/books/hmrc/vatObligation';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

const obligationsTable = 'books_vat_obligations';

type ObligationRow = {
	period_key: string;
	period_start: string;
	period_end: string;
	due_on: string;
	status: VatObligationStatus;
	received_on: string | null;
};

/** The obligations HMRC last gave the organisation, latest period first; none before the table's migration has run. */
export async function findVatObligations(supabase: SupabaseClient, organisationId: string): Promise<VatObligation[]> {
	const query = supabase.from(obligationsTable).select('period_key, period_start, period_end, due_on, status, received_on');
	const { data, error } = await query.eq('organisation_id', organisationId).order('period_start', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data as ObligationRow[]).map(fromObligationRow);
}

/** Keeps each obligation as HMRC now gives it, replacing what was kept for the same period key. */
export async function keepVatObligations(supabase: SupabaseClient, organisationId: string, obligations: VatObligation[]): Promise<void> {
	const readAt = new Date().toISOString();
	const rows = obligations.map((obligation) => ({ organisation_id: organisationId, read_at: readAt, ...toObligationRow(obligation) }));
	const { error } = await supabase.from(obligationsTable).upsert(rows, { onConflict: 'organisation_id,period_key' });
	if (error !== null) throw error;
}

/** Marks the obligation fulfilled on the day HMRC accepted its return, as HMRC's next reading will show it. */
export async function markVatObligationFulfilled(supabase: SupabaseClient, organisationId: string, periodKey: string, receivedOn: string): Promise<void> {
	const fulfilled = { status: VatObligationStatus.fulfilled, received_on: receivedOn };
	const { error } = await supabase.from(obligationsTable).update(fulfilled).eq('organisation_id', organisationId).eq('period_key', periodKey);
	if (error !== null) throw error;
}

function fromObligationRow(row: ObligationRow): VatObligation {
	const { period_key, period_start, period_end, due_on, status, received_on } = row;
	return { periodKey: period_key, periodStart: period_start, periodEnd: period_end, dueOn: due_on, status, receivedOn: received_on };
}

function toObligationRow(obligation: VatObligation): ObligationRow {
	const { periodKey, periodStart, periodEnd, dueOn, status, receivedOn } = obligation;
	return { period_key: periodKey, period_start: periodStart, period_end: periodEnd, due_on: dueOn, status, received_on: receivedOn };
}
