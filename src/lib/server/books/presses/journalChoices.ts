import type { SupabaseClient } from '@supabase/supabase-js';
import { LedgerAccountTypes } from '$lib/data/books/ledgerAccountTypes';
import type { JournalChoices } from '$lib/data/books/presses/journalChoices';
import { findChartOfAccounts } from '../chartOfAccounts';
import { accountChoicesOf, costCentreChoicesOf } from '../organisationBilling/billingChoices';

/** Every account and cost centre in use that a journal or a month-end entry may post to; the layout has let the person in. */
export async function readJournalChoices(service: SupabaseClient, organisationId: string): Promise<JournalChoices> {
	const chart = await findChartOfAccounts(service, organisationId);
	const accounts = Object.values(LedgerAccountTypes).flatMap((accountType) => accountChoicesOf(chart, accountType));
	return { accounts, expenseAccounts: accountChoicesOf(chart, LedgerAccountTypes.expense), costCentres: costCentreChoicesOf(chart) };
}
