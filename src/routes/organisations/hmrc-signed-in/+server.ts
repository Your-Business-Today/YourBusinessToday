import { error, redirect } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { hmrcAccessNotSetUp, readHmrcAccess } from '$lib/server/books/hmrc/hmrcAccess';
import { keepHmrcTokens } from '$lib/server/books/hmrc/hmrcConnections';
import { exchangeHmrcSignInCode, hmrcSignedInPath } from '$lib/server/books/hmrc/hmrcSignIn';
import { takeHmrcSignIn } from '$lib/server/books/hmrc/hmrcSignInCookie';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const httpSeeOther = 303;
const httpBadRequest = 400;
const httpServiceUnavailable = 503;
const httpBadGateway = 502;
const notThisBrowsersSignIn = 'This HMRC sign-in was not started from this browser, or took longer than ten minutes. Start it again from the VAT page.';

/** HMRC sends the person back here once they have signed the organisation in; its tokens are kept and they return to the VAT page. */
export const GET: RequestHandler = async ({ locals, cookies, url }) => {
	const started = takeHmrcSignIn(cookies);
	const isTheSignInStarted = started !== null && url.searchParams.get('state') === started.state;
	if (!isTheSignInStarted) error(httpBadRequest, notThisBrowsersSignIn);
	const { organisationId } = started;
	const { user } = await requireOrganisationModule(locals, organisationId, 'books');
	const vatPage = `/organisations/${organisationId}/books/vat`;
	const code = url.searchParams.get('code');
	if (code === null) redirect(httpSeeOther, vatPage);
	const access = readHmrcAccess();
	if (access === null) error(httpServiceUnavailable, hmrcAccessNotSetUp);
	const tokens = await exchangeHmrcSignInCode(access, code, `${url.origin}${hmrcSignedInPath}`).catch((failure) => {
		if (failure instanceof BooksRefusal) error(httpBadGateway, failure.message);
		throw failure;
	});
	await keepHmrcTokens(supabaseServiceClient(), { organisationId, tokens, environment: access.environment, connectedBy: user.id });
	redirect(httpSeeOther, vatPage);
};
