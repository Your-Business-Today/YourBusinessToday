import { error, redirect } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { hmrcAccessNotSetUp, readHmrcAccess } from '$lib/server/books/hmrc/hmrcAccess';
import { hmrcSignedInPath, hmrcSignInAddressOf } from '$lib/server/books/hmrc/hmrcSignIn';
import { rememberHmrcSignIn } from '$lib/server/books/hmrc/hmrcSignInCookie';
import type { RequestHandler } from './$types';

const httpSeeOther = 303;
const httpServiceUnavailable = 503;

/** Sends the person to HMRC to sign the organisation in with its Government Gateway, remembering which organisation it is for. */
export const GET: RequestHandler = async ({ locals, params, cookies, url }) => {
	const { organisationId } = params;
	await requireOrganisationModule(locals, organisationId, 'books');
	const access = readHmrcAccess();
	if (access === null) error(httpServiceUnavailable, hmrcAccessNotSetUp);
	const state = crypto.randomUUID();
	rememberHmrcSignIn(cookies, { state, organisationId });
	redirect(httpSeeOther, hmrcSignInAddressOf(access, state, `${url.origin}${hmrcSignedInPath}`));
};
