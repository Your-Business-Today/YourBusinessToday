import type { SupabaseClient } from '@supabase/supabase-js';
import { addDays } from '$lib/data/calendarDays';
import type { FraudPreventionFacts } from '$lib/data/books/hmrc/fraudPreventionHeaders';
import { vatObligationFromHmrc, type VatObligation } from '$lib/data/books/hmrc/vatObligation';
import { BooksRefusal } from '../booksRefusal';
import { readHmrcVatObligations } from './hmrcVatApi';
import { hmrcVatCallFor } from './hmrcVatCall';
import { keepVatObligations } from './vatObligations';

const yearOfObligationsInDays = -365;

/**
 * Reads the organisation's VAT obligations for the last year from HMRC, as the person who pressed, checks each and keeps
 * them in place of what was kept before. Answers them, latest period first.
 */
export async function readVatObligationsFromHmrc(
	supabase: SupabaseClient,
	organisationId: string,
	facts: FraudPreventionFacts,
	today: string
): Promise<VatObligation[]> {
	const call = await hmrcVatCallFor(supabase, organisationId, facts);
	const given = await readHmrcVatObligations(call, { from: addDays(today, yearOfObligationsInDays), to: today });
	const checked = given.map(vatObligationFromHmrc);
	const refusal = checked.find((obligation) => typeof obligation === 'string');
	if (refusal !== undefined) throw new BooksRefusal(refusal);
	const obligations = (checked as VatObligation[]).sort((first, second) => second.periodStart.localeCompare(first.periodStart));
	await keepVatObligations(supabase, organisationId, obligations);
	return obligations;
}
