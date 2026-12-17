import type { SupabaseClient } from '@supabase/supabase-js';
import { fraudPreventionHeadersOf, type FraudPreventionFacts } from '$lib/data/books/hmrc/fraudPreventionHeaders';
import { vatRegistrationNumberOf } from '$lib/data/books/hmrc/vatRegistrationNumber';
import { findVatSetup } from '$lib/server/organisations/findVatSetup';
import { BooksRefusal } from '../booksRefusal';
import { hmrcAccessNotSetUp, readHmrcAccess, type HmrcAccess } from './hmrcAccess';
import { freshHmrcTokens } from './hmrcConnections';

const notSignedIn = 'The organisation is not signed in to HMRC: sign it in with its Government Gateway on the books\' VAT page first.';
const noVatNumber = "The organisation's VAT number is not a UK one of nine digits: set it in the VAT section of its setup.";

/** The version of HMRC's VAT (MTD) API YBT is written against, asked for on every call. */
const vatApiVersion = 'application/vnd.hmrc.1.0+json';

/** One call to HMRC's VAT API for a company: whose sign-in, which VAT registration, and the fraud prevention headers. */
export type HmrcVatCall = { access: HmrcAccess; accessToken: string; vrn: string; fraudPreventionHeaders: Record<string, string> };

/** The call for the organisation, or the refusal that says what it must do first: YBT set up, a VAT number, a sign-in. */
export async function hmrcVatCallFor(supabase: SupabaseClient, organisationId: string, facts: FraudPreventionFacts): Promise<HmrcVatCall> {
	const access = readHmrcAccess();
	if (access === null) throw new BooksRefusal(hmrcAccessNotSetUp);
	const { vatNumber } = await findVatSetup(supabase, organisationId);
	const vrn = vatRegistrationNumberOf(vatNumber);
	if (vrn === null) throw new BooksRefusal(noVatNumber);
	const tokens = await freshHmrcTokens(supabase, access, organisationId);
	if (tokens === null) throw new BooksRefusal(notSignedIn);
	return { access, accessToken: tokens.accessToken, vrn, fraudPreventionHeaders: fraudPreventionHeadersOf(facts) };
}

/** The address of one of the company's VAT resources at HMRC, such as obligations or returns. */
export function hmrcVatAddressOf(call: HmrcVatCall, resource: string, query?: URLSearchParams): string {
	const { access, vrn } = call;
	const address = `${access.apiBase}/organisations/vat/${vrn}/${resource}`;
	return query === undefined ? address : `${address}?${query}`;
}

/** The headers every call carries: the fraud prevention headers, the API version and the company's sign-in. */
export function hmrcVatHeadersOf(call: HmrcVatCall): Record<string, string> {
	return { ...call.fraudPreventionHeaders, Accept: vatApiVersion, Authorization: `Bearer ${call.accessToken}` };
}
