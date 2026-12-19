import type { SupabaseClient } from '@supabase/supabase-js';
import { agentUnreachableScript, voicemailScript } from '$lib/data/phoneLines/callScripts';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { findMinutesLeft } from '$lib/server/receptionistMinutes/minutesLeft';
import { CallSteps, callStepAddress } from './callAddresses';
import { voiceAgentScript, type AgentOpening } from './voiceAgentHandover';

const noMinutes = 0;

/**
 * What answers a call the receptionist would take: the voice agent while the line's company holds receptionist
 * minutes, or a plain voicemail when it holds none, so Your Business Today never pays for a minute nobody bought.
 */
export async function receptionistScript(service: SupabaseClient, line: PhoneLine, caller: string, opening: AgentOpening, origin: string): Promise<string> {
	const minutesLeft = await findMinutesLeft(service, line.organisationId);
	const voicemailLeftAddress = callStepAddress(origin, CallSteps.voicemailLeft);
	if (minutesLeft <= noMinutes) return voicemailScript(voicemailLeftAddress);
	const agentScript = await voiceAgentScript(line, caller, opening);
	return agentScript ?? agentUnreachableScript;
}
