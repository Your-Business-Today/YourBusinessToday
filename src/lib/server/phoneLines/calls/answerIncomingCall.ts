import type { SupabaseClient } from '@supabase/supabase-js';
import { AgentOpenings } from '$lib/data/phoneLines/agentOpening';
import { CallWays, ringGroupOf, wayForCall } from '$lib/data/phoneLines/callWay';
import { agentUnreachableScript, ringTheTeamScript } from '$lib/data/phoneLines/callScripts';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import type { ArrivingCall } from '$lib/data/phoneLines/phoneLineCall';
import { logCallReached } from '../phoneLineCallLog';
import { CallSteps, callStepAddress } from './callAddresses';
import { findPhoneLineByNumber } from './findPhoneLineByNumber';
import { receptionistScript } from './receptionistScript';

function ringingScript(line: PhoneLine, origin: string): string {
	const { ringing } = line;
	return ringTheTeamScript({
		lineNumber: line.number,
		numbers: ringGroupOf(line),
		ringSeconds: ringing.ringSeconds ?? 0,
		afterRingingAddress: callStepAddress(origin, CallSteps.afterRinging),
		screeningAddress: callStepAddress(origin, CallSteps.screening, line.lineCode)
	});
}

/**
 * A call reaching one of the lines: in office hours it rings the team first; out of hours, or on a line that rings
 * nobody first, the voice agent answers straight away with its own greeting, or a voicemail when the company holds no
 * receptionist minutes. Every call is logged with its way.
 */
export async function answerIncomingCall(service: SupabaseClient, call: ArrivingCall, origin: string, moment: Date): Promise<string> {
	const line = await findPhoneLineByNumber(service, call.lineNumber);
	if (line === null) return agentUnreachableScript;
	const way = wayForCall(line, moment);
	await logCallReached(service, line.id, call, way);
	if (way === CallWays.rangTheTeam) return ringingScript(line, origin);
	return receptionistScript(service, line, { ...call, opening: AgentOpenings.ownGreeting, personNotReached: null }, origin);
}
