import { error, fail } from '@sveltejs/kit';
import { findQuoteDocument } from '$lib/server/leadQuotes/quoteDocument';
import { askedQuoteVersion, requireQuotePlace } from '$lib/server/leadQuotes/quotePages';
import { readQuoteSendingShown } from '$lib/server/leadQuotes/sending/quoteSendingRecords';
import { sendQuoteFromPage } from '$lib/server/leadQuotes/sending/sendQuoteFromPage';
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
	const [latest] = versions;
	const isLatest = quote !== null && latest !== undefined && latest.version === quote.version;
	return { document, clientId: client.id, sending, isLatest };
};

export const actions = {
	sendQuote: async ({ locals, params, request }) => {
		const place = await requireQuotePlace(locals, params.organisationId, params.clientId);
		const sent = await sendQuoteFromPage(place, await request.formData());
		if (sent.isRefused) return fail(httpBadRequest, { message: sent.words });
		return { sentWords: sent.words };
	}
} satisfies Actions;
