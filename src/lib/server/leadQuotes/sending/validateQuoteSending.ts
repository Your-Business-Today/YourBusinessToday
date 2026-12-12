import type { SigningAsked } from '$lib/projectDocuments/signing/documentSigning';
import { checkExpiresOn, checkSigners, checkSigningMessage } from '$lib/projectDocuments/signing/validateSigningAsked';
import { signingOrders } from '$lib/data/documentSigningRules';

/** What sending a version asks, before its PDF is kept as a document. */
export type QuoteSendingAsked = Omit<SigningAsked, 'documentId'>;

export const quoteSignerRefusal = 'signerName and signerEmail are the person at the company who accepts the quote: a name and an email address';

/** Why a version that stands until a day already gone, or too far ahead for a link, cannot be sent. */
export function quoteExpiryRefusal(validUntil: string): string {
	return `The quote stands until ${validUntil}, and a link can open only from today up to a year ahead: file a new version with another validUntil.`;
}

/**
 * Who accepts the quote and the note sent with the link, each checked against its column. The link stays open until
 * the day the quote stands until, or the usual time when it names none.
 */
export function validateQuoteSending(input: Record<string, unknown>, validUntil: string | null, ukToday: string): QuoteSendingAsked | string {
	const signers = checkSigners([{ name: input.signerName, email: input.signerEmail }]);
	if ('refusal' in signers) return quoteSignerRefusal;
	const expiresOn = checkExpiresOn(validUntil ?? undefined, ukToday);
	if ('refusal' in expiresOn) return quoteExpiryRefusal(validUntil ?? '');
	const message = checkSigningMessage(input.message);
	if ('refusal' in message) return message.refusal;
	return { signers: signers.value, signingOrder: signingOrders.allAtOnce, expiresOn: expiresOn.value, message: message.value };
}
