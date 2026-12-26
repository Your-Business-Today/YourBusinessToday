import type { SupabaseClient } from '@supabase/supabase-js';
import { afterCallText } from '$lib/data/phoneLines/afterCallText';
import { agentUnreachableScript, hangUpScript } from '$lib/data/phoneLines/callScripts';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { isAnsweredOnVapi } from '$lib/data/phoneLines/ringingRules';
import { CallOutcomes, type ArrivingCall, type CallOutcome } from '$lib/data/phoneLines/phoneLineCall';
import { logCallOutcome, readCallAnsweredBy } from '../phoneLineCallLog';
import { findPhoneLineByNumber } from './findPhoneLineByNumber';
import { textTheTeam } from './textTheTeam';
import { AgentOpenings } from './voiceAgentHandover';
import { receptionistScript } from './receptionistScript';

const callerRangOff = 'canceled';

/** How ringing ended, as the network reports it: the dial's status and how long the answered leg lasted. */
export type RingingEnd = { dialStatus: string; answeredSeconds: number | null };

function outcomeOf(answeredBy: string | null, ringingEnd: RingingEnd): CallOutcome {
	if (answeredBy !== null) return CallOutcomes.answered;
	return ringingEnd.dialStatus === callerRangOff ? CallOutcomes.callerHungUp : CallOutcomes.missed;
}

async function textedOrNot(line: PhoneLine | null, words: string): Promise<number> {
	return line === null ? 0 : textTheTeam(line, words);
}

/**
 * After the team was rung: a call someone pressed to take is logged as answered and ends here; one the caller rang
 * off from is logged as such; any other is logged as missed and handed to the voice agent with its missed-call
 * greeting, or to a voicemail when the company holds no receptionist minutes or the line has no receptionist. Everyone
 * rung is texted how the call went.
 */
export async function answerAfterRinging(service: SupabaseClient, call: ArrivingCall, ringingEnd: RingingEnd, origin: string): Promise<string> {
	const line = await findPhoneLineByNumber(service, call.lineNumber);
	const answeredBy = await readCallAnsweredBy(service, call.callSid);
	const outcome = outcomeOf(answeredBy, ringingEnd);
	const answeredSeconds = outcome === CallOutcomes.answered ? ringingEnd.answeredSeconds : null;
	await logCallOutcome(service, call.callSid, outcome, answeredSeconds);
	const isTakenByEllie = line !== null && isAnsweredOnVapi(line.ringing);
	const finishedCall = { lineName: line?.name ?? call.lineNumber, caller: call.caller, outcome, answeredBy, answeredSeconds, isTakenByEllie };
	const texting = textedOrNot(line, afterCallText(finishedCall));
	if (outcome !== CallOutcomes.missed) {
		await texting;
		return hangUpScript;
	}
	if (line === null) return agentUnreachableScript;
	const [script] = await Promise.all([receptionistScript(service, line, call.caller, AgentOpenings.missedCall, origin), texting]);
	return script;
}
