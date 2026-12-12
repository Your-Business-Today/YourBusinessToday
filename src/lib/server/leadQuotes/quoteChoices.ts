import type { SupabaseClient } from '@supabase/supabase-js';
import { LedgerAccountTypes } from '$lib/data/books/ledgerAccountTypes';
import type { QuoteChoices } from '$lib/data/quotes/quoteLineDraft';
import { lineVatChoiceOf } from '$lib/data/vat/lineVatChoice';
import { findChartOfAccounts } from '$lib/server/books/chartOfAccounts';
import { accountChoicesOf, costCentreChoicesOf } from '$lib/server/books/organisationBilling/billingChoices';
import { findVatSetup } from '$lib/server/organisations/findVatSetup';

/** What the quote form offers each line, from the selling organisation's own chart and VAT setup. */
export async function findQuoteChoices(service: SupabaseClient, organisationId: string): Promise<QuoteChoices> {
	const [chart, vatSetup] = await Promise.all([findChartOfAccounts(service, organisationId), findVatSetup(service, organisationId)]);
	return { incomeAccounts: accountChoicesOf(chart, LedgerAccountTypes.income), costCentres: costCentreChoicesOf(chart), vat: lineVatChoiceOf(vatSetup) };
}
