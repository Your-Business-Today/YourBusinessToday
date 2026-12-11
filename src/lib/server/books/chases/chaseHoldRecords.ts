import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChaseHold } from '$lib/data/books/chases/chase';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const chaseHoldsTable = 'books_invoice_chase_holds';

type HoldRow = { id: string; invoice_id: string; reason: string; held_by_name: string; held_at: string };

const holdOf = (row: HoldRow): ChaseHold => ({ id: row.id, invoiceId: row.invoice_id, reason: row.reason, heldByName: row.held_by_name, heldAt: row.held_at });

/** Every invoice in an organisation's books held off chase now, with why; none before 0346 has run. */
export async function findOpenHolds(supabase: SupabaseClient, organisationId: string): Promise<ChaseHold[]> {
	const query = supabase.from(chaseHoldsTable).select('id, invoice_id, reason, held_by_name, held_at').eq('organisation_id', organisationId);
	const { data, error } = await query.is('released_at', null);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as HoldRow[]).map(holdOf);
}

/** A hold to keep: whose books, which invoice, why and who holds it. */
export type HoldToKeep = { organisationId: string; invoiceId: string; reason: string; heldBy: string; heldByName: string };

export async function keepHold(supabase: SupabaseClient, hold: HoldToKeep): Promise<void> {
	const row = { organisation_id: hold.organisationId, invoice_id: hold.invoiceId, reason: hold.reason, held_by: hold.heldBy, held_by_name: hold.heldByName };
	const { error } = await supabase.from(chaseHoldsTable).insert(row);
	if (error) throw error;
}

/** Ends the open hold on an invoice, keeping who released it and when; answers whether there was one to end. */
export async function keepRelease(supabase: SupabaseClient, organisationId: string, release: { invoiceId: string; releasedBy: string; releasedByName: string }): Promise<boolean> {
	const ended = { released_by: release.releasedBy, released_by_name: release.releasedByName, released_at: new Date().toISOString() };
	const query = supabase.from(chaseHoldsTable).update(ended).eq('organisation_id', organisationId).eq('invoice_id', release.invoiceId).is('released_at', null);
	const { data, error } = await query.select('id');
	if (error) throw error;
	return (data as unknown[]).length > 0;
}
