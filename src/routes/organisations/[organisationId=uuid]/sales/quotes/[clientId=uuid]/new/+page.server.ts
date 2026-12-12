import { fail, redirect } from '@sveltejs/kit';
import { fileQuoteForClient } from '$lib/server/leadQuotes/fileQuoteForClient';
import { findQuoteChoices } from '$lib/server/leadQuotes/quoteChoices';
import { quoteFormInputOf } from '$lib/server/leadQuotes/quoteFormInput';
import { requireQuotePlace } from '$lib/server/leadQuotes/quotePages';
import { quotePathOf } from '$lib/components/quotes/quotePaths';
import { readLeadQuote } from '$lib/server/leadQuotes/readLeadQuote';
import { ukClockAt } from '$lib/data/ukClock';
import type { Actions, PageServerLoad } from './$types';

const httpBadRequest = 400;
const httpSeeOther = 303;

export const load: PageServerLoad = async ({ locals, params }) => {
	const place = await requireQuotePlace(locals, params.organisationId, params.clientId);
	const { service, client, organisationId } = place;
	const { date: today } = ukClockAt(new Date());
	const [latest, choices] = await Promise.all([readLeadQuote(service, client.id), findQuoteChoices(service, organisationId)]);
	return { companyName: client.name, clientId: client.id, latest, choices, today };
};

export const actions = {
	fileQuote: async ({ locals, params, request }) => {
		const place = await requireQuotePlace(locals, params.organisationId, params.clientId);
		const { service, client, organisationId, accountId } = place;
		const input = quoteFormInputOf(await request.formData(), client.id);
		const filed = await fileQuoteForClient(service, organisationId, input, accountId);
		if (typeof filed === 'string') return fail(httpBadRequest, { message: filed });
		redirect(httpSeeOther, quotePathOf(organisationId, client.id));
	}
} satisfies Actions;
