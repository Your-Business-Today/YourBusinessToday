import type { SupabaseClient } from '@supabase/supabase-js';
import { briefMoneyOf } from '$lib/data/morningBrief/briefMoney';
import type { BriefMoney } from '$lib/data/morningBrief/morningBrief';
import { cashAtBankOn } from '$lib/server/books/cashAtBank';
import { readWeekEntries } from '$lib/server/books/cashflowWeeks/readCashflowWeeks';

const theWholeCompany = null;

/** The cash at bank today and the money the cashflow expects in and out this week, for the whole company. */
export async function readBriefMoney(supabase: SupabaseClient, organisationId: string, today: string): Promise<BriefMoney> {
	const asked = { asAt: today, costCentreId: theWholeCompany };
	const [cashAtBank, entries] = await Promise.all([cashAtBankOn(supabase, organisationId, today), readWeekEntries(supabase, organisationId, asked)]);
	return briefMoneyOf(cashAtBank, today, entries);
}
