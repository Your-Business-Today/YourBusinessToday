import { error } from '@sveltejs/kit';
import { isSignersTurn, requestStandingOf, signerStandingOf } from '$lib/projectDocuments/signing/signingStanding';
import { readSigningLink, recordSignerOpened } from '$lib/server/documentSigning/signingLinkReading';
import { signerPageDoors } from '$lib/server/documentSigning/signerPageDoors';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { ukToday } from '$lib/server/documentSigning/signingCommands';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;
const noSuchLink = 'This link does not work: a newer link may have been sent to you since, or it was copied only in part.';

/** A signer's own page, reached by their link with no login: the document at the version sent, and where their signing stands. */
export const load: PageServerLoad = async ({ params }) => {
	const supabase = supabaseServiceClient();
	const reading = await readSigningLink(supabase, params.token);
	if (reading === null) error(notFound, noSuchLink);
	const { request, signer } = reading;
	const today = ukToday();
	const isTheirTurn = isSignersTurn(request, signer, today);
	if (isTheirTurn) await recordSignerOpened(supabase, signer.id);
	return {
		ownerName: reading.ownerName,
		documentTitle: reading.documentTitle,
		documentHtml: reading.documentHtml,
		viewUrl: reading.viewUrl,
		mimeType: reading.mimeType,
		signerName: signer.name,
		message: request.message,
		expiresOn: request.expiresOn,
		requestStanding: requestStandingOf(request, today),
		signerStanding: signerStandingOf(request, signer, today),
		isTheirTurn
	};
};

export const actions = signerPageDoors satisfies Actions;
