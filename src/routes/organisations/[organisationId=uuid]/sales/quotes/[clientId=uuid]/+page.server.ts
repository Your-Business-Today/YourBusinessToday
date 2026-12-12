import { error } from '@sveltejs/kit';
import { findQuoteDocument } from '$lib/server/leadQuotes/quoteDocument';
import { askedQuoteVersion, requireQuotePlace } from '$lib/server/leadQuotes/quotePages';
import type { PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const place = await requireQuotePlace(locals, params.organisationId, params.clientId);
	const version = askedQuoteVersion(url);
	const { service, organisationId, client } = place;
	const document = await findQuoteDocument(service, organisationId, client, version);
	const { quote } = document;
	if (version !== null && quote === null) error(notFound, 'That version of the quote could not be found');
	return { document, clientId: client.id };
};
