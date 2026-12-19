import { fail } from '@sveltejs/kit';
import { findKeptDocument } from '$lib/server/projectDocuments/findProjectDocuments';
import { findSigningRequest } from './readDocumentSigning';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { isUuid } from '$lib/data/isUuid';
import { remindSigner, sendDocumentForSigning, ukToday, withdrawSigningRequest, type LinkSending, type SigningContext } from './signingCommands';
import { requestStandingOf, requestStandings } from '$lib/projectDocuments/signing/signingStanding';
import { signingFormInput, unsentLinksNotice } from './signingPageForm';
import { validateSigningAsked } from '$lib/projectDocuments/signing/validateSigningAsked';
import type { DocumentPageRequest, ReachPageOwner } from '$lib/server/projectDocuments/documentPageOwner';

const badRequest = 400;
const notFound = 404;
const badGateway = 502;
const tooManyRequests = 429;

function answerAfterSending(sendings: LinkSending[]) {
	const notice = unsentLinksNotice(sendings);
	if (notice === null) return {};
	return fail(badGateway, { message: notice });
}

async function pageSigningContext(reachOwner: ReachPageOwner, { locals, params }: DocumentPageRequest): Promise<SigningContext | null> {
	const { supabase } = locals;
	const { owner, accountId, name } = await reachOwner(locals, params);
	const document = await findKeptDocument(supabase, owner, params.documentId);
	if (document === null) return null;
	const [account] = await getAccountsById(supabase, [accountId]);
	return { supabase, document, ownerName: name, account };
}

async function requestOnPage({ supabase, document }: SigningContext, form: FormData) {
	const requestId = String(form.get('requestId') ?? '');
	if (!isUuid(requestId)) return null;
	const request = await findSigningRequest(supabase, requestId);
	const isOnThisDocument = request !== null && request.documentId === document.id;
	return isOnThisDocument ? request : null;
}

async function sendForSigning(reachOwner: ReachPageOwner, event: DocumentPageRequest) {
	const context = await pageSigningContext(reachOwner, event);
	if (context === null) return fail(notFound, { message: 'That document is no longer here.' });
	const form = await event.request.formData();
	const { document } = context;
	const asked = validateSigningAsked(signingFormInput(form), document.id, ukToday());
	if (typeof asked === 'string') return fail(badRequest, { message: `Not sent: ${asked}.` });
	const sent = await sendDocumentForSigning(context, asked);
	if ('refusal' in sent) return fail(tooManyRequests, { message: sent.refusal });
	return answerAfterSending(sent.sendings);
}

async function sendSignerLink(reachOwner: ReachPageOwner, event: DocumentPageRequest) {
	const context = await pageSigningContext(reachOwner, event);
	const form = await event.request.formData();
	const request = context === null ? null : await requestOnPage(context, form);
	const signer = request?.signers.find(({ id }) => id === form.get('signerId'));
	if (context === null || request === null || signer === undefined) return fail(notFound, { message: 'That signer is no longer here.' });
	const delivery = await remindSigner(context, request, signer);
	if (delivery === null) return fail(badRequest, { message: `It is not ${signer.name}'s turn to sign, or the request has ended.` });
	if (typeof delivery === 'object') return fail(tooManyRequests, { message: delivery.refusal });
	return answerAfterSending([{ signer, delivery }]);
}

async function withdrawSigning(reachOwner: ReachPageOwner, event: DocumentPageRequest) {
	const context = await pageSigningContext(reachOwner, event);
	const form = await event.request.formData();
	const request = context === null ? null : await requestOnPage(context, form);
	if (context === null || request === null) return fail(notFound, { message: 'That request is no longer here.' });
	const isOpen = requestStandingOf(request, ukToday()) === requestStandings.open;
	if (!isOpen) return fail(badRequest, { message: 'That request has already ended.' });
	await withdrawSigningRequest(context, request);
	return {};
}

/** A document page's doors for signing: send it to be signed, send a signer a fresh link, and withdraw a request. */
export function signingPageActions(reachOwner: ReachPageOwner) {
	return {
		sendForSigning: (event: DocumentPageRequest) => sendForSigning(reachOwner, event),
		remindSigner: (event: DocumentPageRequest) => sendSignerLink(reachOwner, event),
		withdrawSigning: (event: DocumentPageRequest) => withdrawSigning(reachOwner, event)
	};
}
