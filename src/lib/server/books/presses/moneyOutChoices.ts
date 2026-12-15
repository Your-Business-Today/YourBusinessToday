import type { SupabaseClient } from '@supabase/supabase-js';
import { LedgerAccountTypes } from '$lib/data/books/ledgerAccountTypes';
import type { MoneyOutChoices } from '$lib/data/books/presses/moneyOutChoices';
import { lineVatChoiceOf } from '$lib/data/vat/lineVatChoice';
import { findVatSetup } from '$lib/server/organisations/findVatSetup';
import { findChartOfAccounts } from '../chartOfAccounts';
import { accountChoicesOf, costCentreChoicesOf } from '../organisationBilling/billingChoices';

/** What a cost may be coded to: the expense accounts and cost centres in use, the VAT its bill may carry, and today for its date. */
export async function readMoneyOutChoices(supabase: SupabaseClient, organisationId: string, today: string): Promise<MoneyOutChoices> {
	const [chart, vatSetup] = await Promise.all([findChartOfAccounts(supabase, organisationId), findVatSetup(supabase, organisationId)]);
	const vatChoice = lineVatChoiceOf(vatSetup);
	return { expenseAccounts: accountChoicesOf(chart, LedgerAccountTypes.expense), costCentres: costCentreChoicesOf(chart), vatChoice, today };
}
