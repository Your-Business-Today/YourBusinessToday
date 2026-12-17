import type { HmrcReceipt } from '$lib/data/books/hmrc/vatSubmission';
import { hmrcRefusalOf } from './hmrcRefusal';
import { hmrcVatAddressOf, hmrcVatHeadersOf, type HmrcVatCall } from './hmrcVatCall';

/** Sends the declared return to HMRC under the period key of its open obligation, and answers HMRC's receipt as given. */
export async function sendHmrcVatReturn(call: HmrcVatCall, declaration: Record<string, string | number | boolean>): Promise<HmrcReceipt> {
	const headers = { ...hmrcVatHeadersOf(call), 'Content-Type': 'application/json' };
	const response = await fetch(hmrcVatAddressOf(call, 'returns'), { method: 'POST', headers, body: JSON.stringify(declaration) });
	if (!response.ok) throw await hmrcRefusalOf(response, 'the VAT return');
	return (await response.json()) as HmrcReceipt;
}
