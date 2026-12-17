import type { HmrcLiability, HmrcPayment } from '$lib/data/books/hmrc/vatBalance';
import { hmrcRefusalOf } from './hmrcRefusal';
import { hmrcVatAddressOf, hmrcVatHeadersOf, type HmrcVatCall } from './hmrcVatCall';
import type { HmrcReadingWindow } from './hmrcVatApi';

/** HMRC answers Not Found when the company has no liabilities or payments in the window, which is an empty list. */
const hmrcHasNoneInWindow = 404;

/** The charges HMRC holds against the company's VAT in the window, as HMRC gives them. */
export async function readHmrcVatLiabilities(call: HmrcVatCall, window: HmrcReadingWindow): Promise<HmrcLiability[]> {
	const answer = await readHmrcList<{ liabilities?: HmrcLiability[] }>(call, 'liabilities', window);
	return answer.liabilities ?? [];
}

/** The payments HMRC has received towards the company's VAT in the window, as HMRC gives them. */
export async function readHmrcVatPayments(call: HmrcVatCall, window: HmrcReadingWindow): Promise<HmrcPayment[]> {
	const answer = await readHmrcList<{ payments?: HmrcPayment[] }>(call, 'payments', window);
	return answer.payments ?? [];
}

async function readHmrcList<Answer>(call: HmrcVatCall, resource: string, window: HmrcReadingWindow): Promise<Answer> {
	const response = await fetch(hmrcVatAddressOf(call, resource, new URLSearchParams(window)), { headers: hmrcVatHeadersOf(call) });
	if (response.status === hmrcHasNoneInWindow) return {} as Answer;
	if (!response.ok) throw await hmrcRefusalOf(response, `the reading of the VAT ${resource}`);
	return (await response.json()) as Answer;
}
