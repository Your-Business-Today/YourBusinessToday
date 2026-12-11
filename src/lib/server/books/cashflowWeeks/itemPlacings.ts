import type { SupabaseClient } from '@supabase/supabase-js';
import { readItemPlacing, type CashflowGroup, type ItemPlacing } from '$lib/data/books/cashflow/weeks/cashflowGroups';
import { validateRecordId } from '$lib/data/isUuid';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { cashflowItemsTable } from '$lib/server/books/cashflowItems';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

type PlacingRow = { id: string; cashflow_group: CashflowGroup | null; day_of_month: number };

type ProposedRow = { id: string; is_proposed: boolean };

/** The ids of the forecast items that are only proposed; none until 0349 has run. */
async function findProposedItemIds(supabase: SupabaseClient, organisationId: string): Promise<Set<string>> {
	const { data, error } = await supabase.from(cashflowItemsTable).select('id, is_proposed').eq('organisation_id', organisationId).eq('is_proposed', true);
	if (isSchemaNotYetMigrated(error)) return new Set();
	if (error !== null) throw error;
	return new Set((data as ProposedRow[]).map((row) => row.id));
}

/** Where each forecast item is placed in the weekly grid, and whether it is only proposed, by item; empty until 0348 has run. */
export async function findItemPlacings(supabase: SupabaseClient, organisationId: string): Promise<Map<string, ItemPlacing>> {
	const [{ data, error }, proposed] = await Promise.all([
		supabase.from(cashflowItemsTable).select('id, cashflow_group, day_of_month').eq('organisation_id', organisationId),
		findProposedItemIds(supabase, organisationId)
	]);
	if (isSchemaNotYetMigrated(error)) return new Map();
	if (error !== null) throw error;
	const placingOf = (row: PlacingRow) => ({ group: row.cashflow_group, dayOfMonth: row.day_of_month, isProposed: proposed.has(row.id) });
	return new Map((data as PlacingRow[]).map((row) => [row.id, placingOf(row)]));
}

/** Places a forecast item in the weekly grid: its group, its day of the month and whether it is only proposed; answers its title. */
export async function placeCashflowItem(supabase: SupabaseClient, organisationId: string, itemId: unknown, fields: Record<string, unknown>): Promise<string> {
	const id = String(itemId ?? '');
	refuseWhen(validateRecordId('cashflow item', id));
	const placing = readItemPlacing(fields);
	refuseWhen(typeof placing === 'string' ? placing : null);
	const { group, dayOfMonth, isProposed } = placing as ItemPlacing;
	const change = { cashflow_group: group, day_of_month: dayOfMonth, is_proposed: isProposed, updated_at: new Date().toISOString() };
	const query = supabase.from(cashflowItemsTable).update(change).eq('organisation_id', organisationId).eq('id', id);
	const { data, error } = await query.select('title').maybeSingle();
	if (error !== null) throw error;
	if (data === null) throw new BooksRefusal(`No cashflow item ${id} is in this organisation's books; read_cashflow_forecast lists them.`);
	return (data as { title: string }).title;
}
