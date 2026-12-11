import type { SupabaseClient } from '@supabase/supabase-js';
import { LedgerAccountTypes, type LedgerAccountType } from '$lib/data/books/ledgerAccountTypes';
import type { BillingChoice } from '$lib/data/books/organisationBilling';
import { findChartOfAccounts, type ChartOfAccounts } from '../chartOfAccounts';
import type { BillerBooks } from '../billerBooks';

/** What a schedule's line can post to and be kept within: the books' income accounts and cost centres still in use. */
export type BillingChoices = { incomeAccounts: BillingChoice[]; costCentres: BillingChoice[] };

/** The income accounts in code order and the cost centres by name, archived ones left out. */
export async function findBillingChoices(service: SupabaseClient, books: BillerBooks): Promise<BillingChoices> {
	const chart = await findChartOfAccounts(service, books.id);
	return { incomeAccounts: accountChoicesOf(chart, LedgerAccountTypes.income), costCentres: costCentreChoicesOf(chart) };
}

/** The chart's accounts of one type still in use, in code order, each by its code and name. */
export function accountChoicesOf(chart: ChartOfAccounts, accountType: LedgerAccountType): BillingChoice[] {
	const inUse = chart.accounts.filter((account) => account.accountType === accountType && !account.isArchived);
	return inUse.map((account) => ({ id: account.id, label: `${account.code} ${account.name}` }));
}

/** The chart's cost centres still in use, by name. */
export function costCentreChoicesOf(chart: ChartOfAccounts): BillingChoice[] {
	const inUse = chart.costCentres.filter((costCentre) => !costCentre.isArchived);
	return inUse.map((costCentre) => ({ id: costCentre.id, label: costCentre.name }));
}
