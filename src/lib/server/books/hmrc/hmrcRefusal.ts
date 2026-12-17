import { BooksRefusal } from '../booksRefusal';

/** HMRC's error answer: a code and HMRC's own words for it. */
type HmrcErrorAnswer = { code?: unknown; message?: unknown; error?: unknown; error_description?: unknown };

/** Why HMRC refused a call, in HMRC's own words with its code, for the person to act on. */
export async function hmrcRefusalOf(response: Response, whatWasAsked: string): Promise<BooksRefusal> {
	const answer = (await response.json().catch(() => ({}))) as HmrcErrorAnswer;
	const code = String(answer.code ?? answer.error ?? response.status);
	const words = String(answer.message ?? answer.error_description ?? response.statusText);
	return new BooksRefusal(`HMRC refused ${whatWasAsked} (${code}): ${words}`);
}
