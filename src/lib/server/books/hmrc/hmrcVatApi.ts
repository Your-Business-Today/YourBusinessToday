import type { HmrcObligation } from '$lib/data/books/hmrc/vatObligation';
import type { HmrcAccess } from './hmrcAccess';
import { hmrcRefusalOf } from './hmrcRefusal';

/** The version of HMRC's VAT (MTD) API YBT is written against, asked for on every call. */
const vatApiVersion = 'application/vnd.hmrc.1.0+json';

/** One call to HMRC's VAT API for a company: whose sign-in, which VAT registration, and the fraud prevention headers. */
export type HmrcVatCall = { access: HmrcAccess; accessToken: string; vrn: string; fraudPreventionHeaders: Record<string, string> };

/** The first and last days of the obligations asked for; HMRC answers at most 366 days at once. */
export type ObligationWindow = { from: string; to: string };

/** Every obligation HMRC holds for the company in the window, open and fulfilled, as HMRC gives them. */
export async function readHmrcVatObligations(call: HmrcVatCall, window: ObligationWindow): Promise<HmrcObligation[]> {
	const query = new URLSearchParams({ from: window.from, to: window.to });
	const { access, vrn } = call;
	const address = `${access.apiBase}/organisations/vat/${vrn}/obligations?${query}`;
	const headers = { ...call.fraudPreventionHeaders, Accept: vatApiVersion, Authorization: `Bearer ${call.accessToken}` };
	const response = await fetch(address, { headers });
	if (!response.ok) throw await hmrcRefusalOf(response, 'the reading of the VAT obligations');
	const answer = (await response.json()) as { obligations?: HmrcObligation[] };
	return answer.obligations ?? [];
}
