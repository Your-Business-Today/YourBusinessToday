import type { SupabaseClient } from '@supabase/supabase-js';

type NumberRow = { id: string; invoice_number: number };

/** The number each invoice was given in the books, by its id, for the chases and chasers that name them. */
export async function findInvoiceNumbers(supabase: SupabaseClient, invoiceIds: string[]): Promise<Map<string, number>> {
	if (invoiceIds.length === 0) return new Map();
	const { data, error } = await supabase.from('books_invoices').select('id, invoice_number').in('id', invoiceIds);
	if (error) throw error;
	return new Map((data as NumberRow[]).map((row) => [row.id, row.invoice_number]));
}
