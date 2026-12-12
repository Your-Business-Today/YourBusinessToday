import type { SupabaseClient } from '@supabase/supabase-js';
import type { VatOwed } from '$lib/data/books/invoicePostings';
import { SystemAccounts } from '$lib/data/books/systemAccounts';
import { findOrOpenSystemAccount } from './systemAccounts';

const nothing = 0;

/** The VAT an invoice charged and the account it is owed to HMRC on, or null when it charged none, so no account is opened for it. */
export async function findVatOwed(supabase: SupabaseClient, organisationId: string, vat: number): Promise<VatOwed | null> {
	if (vat === nothing) return null;
	const accountId = await findOrOpenSystemAccount(supabase, organisationId, SystemAccounts.vatOwed);
	return { accountId, amount: vat };
}
