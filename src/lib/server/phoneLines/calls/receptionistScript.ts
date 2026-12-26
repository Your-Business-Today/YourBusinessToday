import type { SupabaseClient } from '@supabase/supabase-js';
import { agentUnreachableScript, voicemailScript } from '$lib/data/phoneLines/callScripts';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import type { CallToTake } from '$lib/data/phoneLines/phoneLineCall';
import { isAnsweredOnVapi } from '$lib/data/phoneLines/ringingRules';
import { findMinutesLeft } from '$lib/server/receptionistMinutes/minutesLeft';
import { CallSteps, callStepAddress } from './callAddresses';
import { receptionistHandoverScript } from '../receptionist/receptionistHandover';
import { voiceAgentScript } from './voiceAgentHandover';

const noMinutes = 0;

/**
 * What answers a call the receptionist would take: while the line's company holds receptionist minutes, Ellie on a line
 * held on Vapi, or the line's own receptionist on any other; a plain voicemail when the company holds no minutes, so
 * Your Business Today never pays for a minute nobody bought, or when the line has no receptionist to take the call.
 */
export async function receptionistScript(service: SupabaseClient, line: PhoneLine, call: CallToTake, origin: string): Promise<string> {
	const minutesLeft = await findMinutesLeft(service, line.organisationId);
	const voicemailLeftAddress = callStepAddress(origin, CallSteps.voicemailLeft);
	if (minutesLeft <= noMinutes) return voicemailScript(voicemailLeftAddress);
	if (isAnsweredOnVapi(line.ringing)) {
		const agentScript = await voiceAgentScript(line, call.caller, call.opening);
		return agentScript ?? agentUnreachableScript;
	}
	const receptionist = await receptionistHandoverScript(service, line, call);
	return receptionist ?? voicemailScript(voicemailLeftAddress);
}
