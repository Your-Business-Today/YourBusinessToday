import type { SupabaseClient } from '@supabase/supabase-js';
import { splitAzureCostsByClient, type AzureClientCosts, type AzureCostRow } from '$lib/data/books/azure/azureClientCosts';
import type { MonthKey } from '$lib/data/books/monthKey';
import { readAzureCostAccess } from '$lib/server/azureCosts/azureCostAccess';
import { readAzureCostRows } from '$lib/server/azureCosts/readAzureCostRows';
import { BooksRefusal } from './booksRefusal';
import { findAzureCostSources } from './azureCostSources';

/** The month's Azure cost by client, or null while the read-only access is not set up in Vercel. */
export async function readAzureClientCosts(supabase: SupabaseClient, organisationId: string, month: MonthKey): Promise<AzureClientCosts | null> {
	const access = readAzureCostAccess();
	if (access === null) return null;
	const [rows, sources] = await Promise.all([readAzureCostRows(access, month), findAzureCostSources(supabase, organisationId)]);
	return splitAzureCostsByClient(rows, sources, currencyOf(rows));
}

const oneCurrency = 1;

function currencyOf(rows: AzureCostRow[]): string {
	const currencies = [...new Set(rows.map((row) => row.currency).filter((currency) => currency !== ''))];
	const isBilledInSeveralCurrencies = currencies.length > oneCurrency;
	const refusal = `The subscriptions bill in more than one currency (${currencies.join(', ')}), so their costs cannot be added together.`;
	if (isBilledInSeveralCurrencies) throw new BooksRefusal(refusal);
	return currencies[0] ?? '';
}
