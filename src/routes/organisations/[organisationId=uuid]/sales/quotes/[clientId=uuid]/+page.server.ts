import { error, fail } from '@sveltejs/kit';
import { findQuoteDocument } from '$lib/server/leadQuotes/quoteDocument';
import { askedQuoteVersion, requireQuotePlace } from '$lib/server/leadQuotes/quotePages';
import { readQuoteSendingShown } from '$lib/server/leadQuotes/sending/quoteSendingRecords';
import { sendQuoteFromPage } from '$lib/server/leadQuotes/sending/sendQuoteFromPage';
import { readQuoteBillingOnPage } from '$lib/server/leadQuotes/billing/quoteBillingOnPage';
import { raiseQuoteFromPage } from '$lib/server/leadQuotes/billing/raiseQuoteFromPage';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;
const httpBadRequest = 400;

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const place = await requireQuotePlace(locals, params.organisationId, params.clientId);
	const version = askedQuoteVersion(url);
	const { service, organisationId, client } = place;
	const document = await findQuoteDocument(service, organisationId, client, version);
	const { quote, versions } = document;
	if (version !== null && quote === null) error(notFound, 'That version of the quote could not be found');
	const sending = quote === null ? null : await readQuoteSendingShown(service, quote.id);
	const billing = quote === null ? null : await readQuoteBillingOnPage(place, quote.id);
	const [latest] = versions;
	const isLatest = quote !== null && latest !== undefined && latest.version === quote.version;
	return { document, clientId: client.id, sending, billing, isLatest };
};

export const actions = {
	sendQuote: async ({ locals, params, request }) => {
		const place = await requireQuotePlace(locals, params.organisationId, params.clientId);
		const sent = await sendQuoteFromPage(place, await request.formData());
		if (sent.isRefused) return fail(httpBadRequest, { message: sent.words });
		return { doneWords: sent.words };
	},
	raiseInvoice: async ({ locals, params, request }) => {
		const place = await requireQuotePlace(locals, params.organisationId, params.clientId);
		const raised = await raiseQuoteFromPage(locals, place, await request.formData());
		if (raised.isRefused) return fail(httpBadRequest, { message: raised.words });
		return { doneWords: raised.words };
	}
} satisfies Actions;
