import type { EmailDelivery } from '$lib/data/emailDelivery';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import type { QuotePlace } from '../quotePages';
import { sendQuoteForAcceptance } from './sendQuoteForAcceptance';

/** What the page says after a press of Send: what went, or why nothing did. */
export type PageSending = { isRefused: boolean; words: string };

const deliveryWords: Record<EmailDelivery, (name: string) => string> = {
	sent: (name) => `The link is on its way to ${name}.`,
	skipped: (name) => `It is kept as sent, but email is not set up here, so no link went to ${name}.`,
	failed: (name) => `It is kept as sent, but the email to ${name} did not go: send a fresh link from the sent copy's signing.`
};

const sendingFormFields = ['signerName', 'signerEmail', 'message'] as const;

function sendingInputOf(form: FormData): Record<string, unknown> {
	return Object.fromEntries(sendingFormFields.map((field) => [field, form.get(field) ?? undefined]));
}

/** Sends the latest version from the quote's page, as the person on it, with who accepts it as the form gives them. */
export async function sendQuoteFromPage(place: QuotePlace, form: FormData): Promise<PageSending> {
	const { service, organisationId, organisationName, client, accountId } = place;
	const [account] = await getAccountsById(service, [accountId]);
	if (account === undefined) return { isRefused: true, words: 'Your account could not be read, so nothing was sent.' };
	const sent = await sendQuoteForAcceptance({ service, organisationId, organisationName, client, account }, sendingInputOf(form));
	if (typeof sent === 'string') return { isRefused: true, words: sent };
	const { version, request, delivery } = sent;
	const [signer] = request.signers;
	const told = deliveryWords[delivery ?? 'failed'](signer.name);
	return { isRefused: false, words: `Version ${version} was sent for acceptance. ${told}` };
}
