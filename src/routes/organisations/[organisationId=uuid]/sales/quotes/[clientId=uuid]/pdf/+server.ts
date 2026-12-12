import { error } from '@sveltejs/kit';
import { findQuoteDocument } from '$lib/server/leadQuotes/quoteDocument';
import { askedQuoteVersion, requireQuotePlace } from '$lib/server/leadQuotes/quotePages';
import { quotePdfDownloadOf } from '$lib/server/leadQuotes/quotePdf/quotePdfDownload';
import type { RequestHandler } from './$types';

const notFound = 404;

export const GET: RequestHandler = async ({ locals, params, url }) => {
	const place = await requireQuotePlace(locals, params.organisationId, params.clientId);
	const document = await findQuoteDocument(place.service, place.organisationId, place.client, askedQuoteVersion(url));
	const { quote } = document;
	if (quote === null) error(notFound, 'No quote has been filed for that company yet');
	return quotePdfDownloadOf(document, quote);
};
