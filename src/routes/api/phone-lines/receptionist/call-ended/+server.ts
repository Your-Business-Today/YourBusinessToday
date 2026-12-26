import { error, json } from '@sveltejs/kit';
import { isFinishedCallReport, parseReceptionistCallReport } from '$lib/data/phoneLines/receptionist/receptionistCallReport';
import { isSignedByElevenLabs } from '$lib/server/phoneLines/receptionist/elevenLabsWebhook';
import { keepReceptionistCall } from '$lib/server/phoneLines/receptionist/keepReceptionistCall';
import { findReceptionistByAgent } from '$lib/server/phoneLines/receptionist/receptionistRecord';
import { takeMinutesOfCall } from '$lib/server/receptionistMinutes/takeCallMinutes';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const HttpStatus = { badRequest: 400, unauthorised: 401 } as const;

function eventIn(body: string): unknown {
	try {
		return JSON.parse(body);
	} catch {
		return null;
	}
}

/**
 * ElevenLabs posts here once a receptionist's call has ended, and the call's minutes are taken from its company and
 * the call kept in its call log, once however often it is reported. Only a webhook ElevenLabs signed is let in; any other kind, and any agent YBT does not
 * keep, is acknowledged and left. See docs/phone-lines.md.
 */
export const POST: RequestHandler = async ({ request }) => {
	const body = await request.text();
	const signature = request.headers.get('elevenlabs-signature') ?? '';
	const isSigned = isSignedByElevenLabs(signature, body, new Date());
	if (!isSigned) error(HttpStatus.unauthorised, 'unauthorised');
	const event = eventIn(body);
	if (!isFinishedCallReport(event)) return json({ ok: true, skipped: 'not a finished call' });
	const report = parseReceptionistCallReport(event);
	if (report === null) error(HttpStatus.badRequest, 'not_a_call_report');
	const service = supabaseServiceClient();
	const receptionist = await findReceptionistByAgent(service, report.agentId);
	if (receptionist === null) return json({ ok: true, skipped: 'not a receptionist held here' });
	await takeMinutesOfCall(service, { organisationId: receptionist.organisationId, callId: report.callId, callSeconds: report.callSeconds });
	await keepReceptionistCall(service, receptionist, report);
	return json({ ok: true });
};
