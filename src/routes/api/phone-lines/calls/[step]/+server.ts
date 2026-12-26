import { error } from '@sveltejs/kit';
import { answeredSecondsOf, validateArrivingCall, validateTeamMemberLeg } from '$lib/data/phoneLines/arrivingCallRules';
import { hangUpScript } from '$lib/data/phoneLines/callScripts';
import { answerAfterPassing } from '$lib/server/phoneLines/calls/answerAfterPassing';
import { answerAfterRinging } from '$lib/server/phoneLines/calls/answerAfterRinging';
import { answerIncomingCall } from '$lib/server/phoneLines/calls/answerIncomingCall';
import { CallSteps, lineCodeParameter } from '$lib/server/phoneLines/calls/callAddresses';
import { screenTeamMember, takeCallForTeamMember } from '$lib/server/phoneLines/calls/screenTeamMember';
import { signedCallParameters } from '$lib/server/phoneLines/calls/signedCallParameters';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const HttpStatus = { badRequest: 400, notFound: 404 } as const;
const scriptHeaders = { 'Content-Type': 'text/xml' };

async function scriptFor(step: string, parameters: Record<string, string>, address: URL): Promise<string> {
	if (step === CallSteps.voicemailLeft) return hangUpScript;
	const service = supabaseServiceClient();
	const lineCode = address.searchParams.get(lineCodeParameter) ?? '';
	if (step === CallSteps.screening || step === CallSteps.answered) {
		const leg = validateTeamMemberLeg(parameters, lineCode);
		if (leg === null) error(HttpStatus.badRequest, 'not_a_team_member_leg');
		if (step === CallSteps.screening) return screenTeamMember(service, leg, address.origin);
		return takeCallForTeamMember(service, leg, parameters.Digits ?? '');
	}
	const call = validateArrivingCall(parameters);
	if (call === null) error(HttpStatus.badRequest, 'not_a_call');
	const moment = new Date();
	if (step === CallSteps.incoming) return answerIncomingCall(service, call, address.origin, moment);
	const ringingEnd = { dialStatus: parameters.DialCallStatus ?? '', answeredSeconds: answeredSecondsOf(parameters) };
	if (step === CallSteps.passingEnded) return answerAfterPassing(service, call, ringingEnd, address.origin);
	return answerAfterRinging(service, call, ringingEnd, address.origin);
}

/**
 * Twilio knocks here as a call to one of the lines goes: when it arrives, when a team member picks up, when they press
 * to take it, when ringing the team or someone the receptionist passed the call to ends, and when a voicemail has been left. Only a request Twilio signed is let in. See docs/phone-lines.md.
 */
export const POST: RequestHandler = async ({ params, request, url }) => {
	const isKnownStep = (Object.values(CallSteps) as string[]).includes(params.step);
	if (!isKnownStep) error(HttpStatus.notFound, 'no_such_call_step');
	const parameters = await signedCallParameters(request, url);
	const script = await scriptFor(params.step, parameters, url);
	return new Response(script, { headers: scriptHeaders });
};
