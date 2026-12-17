import type { SupabaseClient } from '@supabase/supabase-js';
import { agentUnreachableScript, hangUpScript } from '$lib/data/phoneLines/callScripts';
import { CallOutcomes, type ArrivingCall } from '$lib/data/phoneLines/phoneLineCall';
import { logCallOutcome, readCallAnsweredBy } from '../phoneLineCallLog';
import { findPhoneLineByNumber } from './findPhoneLineByNumber';
import { AgentOpenings, voiceAgentScript } from './voiceAgentHandover';

const callerRangOff = 'canceled';

/** How ringing ended, as the network reports it: the dial's status and how long the answered leg lasted. */
export type RingingEnd = { dialStatus: string; answeredSeconds: number | null };

/**
 * After the team was rung: a call someone pressed to take is logged as answered and ends here; one the caller rang
 * off from is logged as such; any other is logged as missed and handed to the voice agent with its missed-call greeting.
 */
export async function answerAfterRinging(service: SupabaseClient, call: ArrivingCall, ringingEnd: RingingEnd): Promise<string> {
	const answeredBy = await readCallAnsweredBy(service, call.callSid);
	if (answeredBy !== null) {
		await logCallOutcome(service, call.callSid, CallOutcomes.answered, ringingEnd.answeredSeconds);
		return hangUpScript;
	}
	if (ringingEnd.dialStatus === callerRangOff) {
		await logCallOutcome(service, call.callSid, CallOutcomes.callerHungUp, null);
		return hangUpScript;
	}
	await logCallOutcome(service, call.callSid, CallOutcomes.missed, null);
	const line = await findPhoneLineByNumber(service, call.lineNumber);
	if (line === null) return agentUnreachableScript;
	const agentScript = await voiceAgentScript(line, call.caller, AgentOpenings.missedCall);
	return agentScript ?? agentUnreachableScript;
}
