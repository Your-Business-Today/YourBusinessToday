import { fail, type RequestEvent } from '@sveltejs/kit';
import { declineAsSigner, signAsSigner, type AnswerPlace } from './signerAnswers';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

type SignerPageRequest = RequestEvent<{ token: string }>;

const badRequest = 400;
const browserHeader = 'user-agent';

function placeOf(event: SignerPageRequest): AnswerPlace {
	const { request } = event;
	const browser = request.headers.get(browserHeader) ?? '';
	return { address: event.getClientAddress(), browser };
}

function signatureInput(form: FormData): Record<string, unknown> {
	const fields = ['signedName', 'signedPosition', 'signingFor', 'agreesToSignElectronically', 'isAuthorised'];
	return Object.fromEntries(fields.map((field) => [field, form.get(field) ?? undefined]));
}

async function sign(event: SignerPageRequest) {
	const { request, params } = event;
	const form = await request.formData();
	const refusal = await signAsSigner(supabaseServiceClient(), params.token, signatureInput(form), placeOf(event));
	if (refusal === null) return {};
	return fail(badRequest, { message: `Not signed: ${refusal}.` });
}

async function decline(event: SignerPageRequest) {
	const { request, params } = event;
	const form = await request.formData();
	const refusal = await declineAsSigner(supabaseServiceClient(), params.token, form.get('reason') ?? undefined, placeOf(event));
	if (refusal === null) return {};
	return fail(badRequest, { message: `Not declined: ${refusal}.` });
}

/** The doors of a signer's own page, which needs no login: sign, or decline with a reason. */
export const signerPageDoors = { sign, decline };
