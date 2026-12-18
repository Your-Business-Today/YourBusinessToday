import { error, json } from '@sveltejs/kit';
import { inboundEmailSettings } from '$lib/server/receivedReplies/inboundEmailSettings';
import { isSignedByResend } from '$lib/server/receivedReplies/resendSignature';
import { receivedEmailNoticeOf } from '$lib/server/receivedReplies/receivedEmailNotice';
import { receiveInboundEmail } from '$lib/server/receivedReplies/receiveInboundEmail';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

/**
 * Resend calls this for every email received on its account (email.received). Its recipients say where it goes: a
 * reply to an approach at reply.yourbusiness.today, a company's mail at <handle>@mail.yourbusiness.today, and any
 * other domain's mail is left unread. Only a call Resend signed is let in, and nothing is let in until the inbound
 * route is set up. An error answers 500, so Resend sends the call again.
 */
export const POST: RequestHandler = async ({ request }) => {
	const settings = inboundEmailSettings();
	if (settings === null) error(503, 'inbound_email_not_configured');
	const body = await request.text();
	const signature = {
		id: request.headers.get('svix-id'),
		timestamp: request.headers.get('svix-timestamp'),
		signature: request.headers.get('svix-signature')
	};
	if (!isSignedByResend(body, signature, settings.webhookSecret)) error(400, 'invalid_signature');
	const notice = receivedEmailNoticeOf(body);
	if (notice === null) return json({ outcome: 'not_a_received_email' });
	return json(await receiveInboundEmail(supabaseServiceClient(), notice, settings));
};
