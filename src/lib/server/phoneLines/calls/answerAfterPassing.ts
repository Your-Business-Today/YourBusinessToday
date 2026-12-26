import type { SupabaseClient } from '@supabase/supabase-js';
import { AgentOpenings } from '$lib/data/phoneLines/agentOpening';
import { agentUnreachableScript, hangUpScript } from '$lib/data/phoneLines/callScripts';
import { CallOutcomes, type ArrivingCall } from '$lib/data/phoneLines/phoneLineCall';
import { logCallOutcome, readCallAnsweredBy } from '../phoneLineCallLog';
import { findPhoneCallPassOn, recordPassOnOutcome } from '../receptionist/passOns/passOnRecord';
import { findPhoneLineByNumber } from './findPhoneLineByNumber';
import { receptionistScript } from './receptionistScript';
import { endingOfRinging, type RingingEnd } from './ringingEnd';

/**
 * After the receptionist passed a call on: one the person took is logged as answered and ends here, one the caller rang
 * off from ends, and one nobody took goes back to the receptionist, which says who could not be reached and offers to
 * take a message.
 */
export async function answerAfterPassing(service: SupabaseClient, call: ArrivingCall, ringingEnd: RingingEnd, origin: string): Promise<string> {
	const answeredBy = await readCallAnsweredBy(service, call.callSid);
	const { outcome, answeredSeconds } = endingOfRinging(answeredBy, ringingEnd);
	await recordPassOnOutcome(service, call.callSid, outcome, answeredSeconds);
	if (outcome === CallOutcomes.answered) await logCallOutcome(service, call.callSid, outcome, answeredSeconds);
	if (outcome !== CallOutcomes.missed) return hangUpScript;
	const [line, passOn] = await Promise.all([findPhoneLineByNumber(service, call.lineNumber), findPhoneCallPassOn(service, call.callSid)]);
	if (line === null || passOn === null) return agentUnreachableScript;
	const { callSid, caller } = call;
	return receptionistScript(service, line, { callSid, caller, opening: AgentOpenings.notReached, personNotReached: passOn.personName }, origin);
}
