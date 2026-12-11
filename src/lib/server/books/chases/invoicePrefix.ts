import type { SupabaseClient } from '@supabase/supabase-js';
import { invoiceSettingDefaults } from '$lib/data/books/booksSettings';
import { findBooksSettings } from '$lib/server/books/booksSettings';

/** What the organisation's invoice numbers start with, such as INV. */
export async function findInvoicePrefix(supabase: SupabaseClient, organisationId: string): Promise<string> {
	const settings = await findBooksSettings(supabase, organisationId);
	return settings?.invoicePrefix ?? invoiceSettingDefaults.invoicePrefix;
}
