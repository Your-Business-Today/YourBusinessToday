import type { SupabaseClient } from '@supabase/supabase-js';
import { addDays } from '$lib/data/calendarDays';
import type { FraudPreventionFacts } from '$lib/data/books/hmrc/fraudPreventionHeaders';
import { vatLiabilityFromHmrc, vatPaymentFromHmrc, type VatBalances } from '$lib/data/books/hmrc/vatBalance';
import { BooksRefusal } from '../booksRefusal';
import { readHmrcVatLiabilities, readHmrcVatPayments } from './hmrcVatBalanceApi';
import { hmrcVatCallFor } from './hmrcVatCall';
import { keepVatBalances } from './vatBalances';

const yearOfBalancesInDays = -365;

/**
 * Reads what HMRC says the organisation owes for VAT and has paid over the last year, as the person who pressed, checks
 * each and keeps them in place of what was kept before.
 */
export async function readVatBalancesFromHmrc(
	supabase: SupabaseClient,
	organisationId: string,
	facts: FraudPreventionFacts,
	today: string
): Promise<VatBalances> {
	const call = await hmrcVatCallFor(supabase, organisationId, facts);
	const window = { from: addDays(today, yearOfBalancesInDays), to: today };
	const givenLiabilities = await readHmrcVatLiabilities(call, window);
	const givenPayments = await readHmrcVatPayments(call, window);
	const balances = { liabilities: everyOneKept(givenLiabilities.map(vatLiabilityFromHmrc)), payments: everyOneKept(givenPayments.map(vatPaymentFromHmrc)) };
	await keepVatBalances(supabase, organisationId, balances);
	return balances;
}

function everyOneKept<Kept>(checked: (Kept | string)[]): Kept[] {
	const refusal = checked.find((each) => typeof each === 'string');
	if (refusal !== undefined) throw new BooksRefusal(refusal as string);
	return checked as Kept[];
}
