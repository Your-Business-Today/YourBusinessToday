import { error, redirect } from '@sveltejs/kit';
import { optOutAddress } from '$lib/server/approaches/approachEmail';
import { optOutOfApproaches, readStopLink } from '$lib/server/approaches/optOutOfApproaches';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const noSuchLink = 'This link does not stop anything: it may have been copied only in part.';
const seeOther = 303;

/** A mail client's one-click unsubscribe (RFC 8058): stops approach emails to the firm, as the stop page's button does. */
export const POST: RequestHandler = async ({ params }) => {
	const serviceSupabase = supabaseServiceClient();
	const approach = await readStopLink(serviceSupabase, params.token);
	if (approach === null) error(404, noSuchLink);
	if (!approach.hasOptedOut) await optOutOfApproaches(serviceSupabase, approach);
	return new Response('Stopped: we will not write again.');
};

/** A mail client that opens the unsubscribe address instead of posting to it is taken to the stop page. */
export const GET: RequestHandler = ({ params }) => redirect(seeOther, new URL(optOutAddress(params.token)).pathname);
