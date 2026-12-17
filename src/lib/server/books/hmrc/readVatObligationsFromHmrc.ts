import type { SupabaseClient } from '@supabase/supabase-js';
import { addDays } from '$lib/data/calendarDays';
import { fraudPreventionHeadersOf, type FraudPreventionFacts } from '$lib/data/books/hmrc/fraudPreventionHeaders';
import { vatObligationFromHmrc, type VatObligation } from '$lib/data/books/hmrc/vatObligation';
import { vatRegistrationNumberOf } from '$lib/data/books/hmrc/vatRegistrationNumber';
import { findVatSetup } from '$lib/server/organisations/findVatSetup';
import { BooksRefusal } from '../booksRefusal';
import { hmrcAccessNotSetUp, readHmrcAccess } from './hmrcAccess';
import { freshHmrcTokens } from './hmrcConnections';
import { readHmrcVatObligations, type HmrcVatCall } from './hmrcVatApi';
import { keepVatObligations } from './vatObligations';

const yearOfObligationsInDays = -365;
const notSignedIn = 'The organisation is not signed in to HMRC: sign it in with its Government Gateway on the books\' VAT page first.';
const noVatNumber = "The organisation's VAT number is not a UK one of nine digits: set it in the VAT section of its setup.";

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
	const call = await vatCallFor(supabase, organisationId, facts);
	const given = await readHmrcVatObligations(call, { from: addDays(today, yearOfObligationsInDays), to: today });
	const checked = given.map(vatObligationFromHmrc);
	const refusal = checked.find((obligation) => typeof obligation === 'string');
	if (refusal !== undefined) throw new BooksRefusal(refusal);
	const obligations = (checked as VatObligation[]).sort((first, second) => second.periodStart.localeCompare(first.periodStart));
	await keepVatObligations(supabase, organisationId, obligations);
	return obligations;
}

async function vatCallFor(supabase: SupabaseClient, organisationId: string, facts: FraudPreventionFacts): Promise<HmrcVatCall> {
	const access = readHmrcAccess();
	if (access === null) throw new BooksRefusal(hmrcAccessNotSetUp);
	const { vatNumber } = await findVatSetup(supabase, organisationId);
	const vrn = vatRegistrationNumberOf(vatNumber);
	if (vrn === null) throw new BooksRefusal(noVatNumber);
	const tokens = await freshHmrcTokens(supabase, access, organisationId);
	if (tokens === null) throw new BooksRefusal(notSignedIn);
	return { access, accessToken: tokens.accessToken, vrn, fraudPreventionHeaders: fraudPreventionHeadersOf(facts) };
}
