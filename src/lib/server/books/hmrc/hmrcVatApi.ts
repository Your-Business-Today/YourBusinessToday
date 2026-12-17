import type { HmrcObligation } from '$lib/data/books/hmrc/vatObligation';
import { hmrcRefusalOf } from './hmrcRefusal';
import { hmrcVatAddressOf, hmrcVatHeadersOf, type HmrcVatCall } from './hmrcVatCall';

export type { HmrcVatCall } from './hmrcVatCall';

/** The first and last days of what is asked for; HMRC answers at most 366 days at once. */
export type HmrcReadingWindow = { from: string; to: string };

/** Every obligation HMRC holds for the company in the window, open and fulfilled, as HMRC gives them. */
export async function readHmrcVatObligations(call: HmrcVatCall, window: HmrcReadingWindow): Promise<HmrcObligation[]> {
	const address = hmrcVatAddressOf(call, 'obligations', new URLSearchParams(window));
	const response = await fetch(address, { headers: hmrcVatHeadersOf(call) });
	if (!response.ok) throw await hmrcRefusalOf(response, 'the reading of the VAT obligations');
	const answer = (await response.json()) as { obligations?: HmrcObligation[] };
	return answer.obligations ?? [];
}
