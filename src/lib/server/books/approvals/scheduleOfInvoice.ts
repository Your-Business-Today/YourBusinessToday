import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { invoicesTable } from '$lib/server/books/invoiceRecord';

/** The billing schedule that raised the invoice, or none when a person drafted it. */
export async function findScheduleOfInvoice(supabase: SupabaseClient, organisationId: string, invoiceId: string): Promise<string | null> {
	const query = supabase.from(invoicesTable).select('billing_schedule_id').eq('organisation_id', organisationId);
	const { data, error } = await query.eq('id', invoiceId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	const row = data as { billing_schedule_id: string | null } | null;
	return row?.billing_schedule_id ?? null;
}
