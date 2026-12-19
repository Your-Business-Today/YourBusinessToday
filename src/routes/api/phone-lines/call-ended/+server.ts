import { error, json } from '@sveltejs/kit';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { endOfCallMessage, parseCallReport } from '$lib/data/phoneLines/callReport';
import { isFromVoiceAgent } from '$lib/server/phoneLines/calls/voiceAgentWebhook';
import { noLineHeld, sendCallEmail } from '$lib/server/phoneLines/callEmails/sendCallEmail';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const HttpStatus = { unauthorised: 401, notFound: 404, failed: 500 } as const;

/**
 * The voice agent's server address: it posts here as each call goes, and the report it sends once a call has ended
 * becomes an email to the team of the line called. Every other message is acknowledged and left. See docs/phone-lines.md.
 */
export const POST: RequestHandler = async ({ request }) => {
	if (!isFromVoiceAgent(request)) error(HttpStatus.unauthorised, 'unauthorised');
	const message = endOfCallMessage(await request.json().catch(() => null));
	if (message === null) return json({ ok: true, skipped: 'not an end-of-call report' });
	const result = await sendCallEmail(supabaseServiceClient(), parseCallReport(message));
	if (result.delivery === noLineHeld) error(HttpStatus.notFound, 'no_line_on_that_number');
	if (result.delivery !== emailDeliveries.sent) error(HttpStatus.failed, 'call_email_not_sent');
	return json({ ok: true, sentTo: result.sentTo });
};
