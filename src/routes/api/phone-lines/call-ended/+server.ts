import { error, json } from '@sveltejs/kit';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { endOfCallMessage, parseCallReport } from '$lib/data/phoneLines/callReport';
import { confirmCallOut } from '$lib/server/phoneLines/calls/confirmCallOut';
import { textCallOutMessage } from '$lib/server/phoneLines/calls/textCallOutMessage';
import { isFromVoiceAgent } from '$lib/server/phoneLines/calls/voiceAgentWebhook';
import { noLineHeld, sendCallEmail } from '$lib/server/phoneLines/callEmails/sendCallEmail';
import { takeCallMinutes } from '$lib/server/receptionistMinutes/takeCallMinutes';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const HttpStatus = { unauthorised: 401, notFound: 404, failed: 500 } as const;

/**
 * The voice agent's server address: it posts here as each call goes, and the report it sends once a call has ended
 * takes its minutes from the company's receptionist minutes and becomes an email to the team of the line called, and
 * on a call-out line a text to its call-out team; a call-out's caller is texted that it was taken where the line says to. A report sent twice takes its minutes once. Every other message is acknowledged and left. See docs/phone-lines.md.
 */
export const POST: RequestHandler = async ({ request }) => {
	if (!isFromVoiceAgent(request)) error(HttpStatus.unauthorised, 'unauthorised');
	const message = endOfCallMessage(await request.json().catch(() => null));
	if (message === null) return json({ ok: true, skipped: 'not an end-of-call report' });
	const service = supabaseServiceClient();
	const report = parseCallReport(message);
	await takeCallMinutes(service, report);
	const [result] = await Promise.all([sendCallEmail(service, report), textCallOutMessage(service, report), confirmCallOut(service, report)]);
	if (result.delivery === noLineHeld) error(HttpStatus.notFound, 'no_line_on_that_number');
	if (result.delivery !== emailDeliveries.sent) error(HttpStatus.failed, 'call_email_not_sent');
	return json({ ok: true, sentTo: result.sentTo });
};
