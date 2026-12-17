import type { SupabaseClient } from '@supabase/supabase-js';
import { connectScript, hangUpScript, isPressToAnswer, screeningScript } from '$lib/data/phoneLines/callScripts';
import { logCallAnsweredBy } from '../phoneLineCallLog';
import { CallSteps, callStepAddress } from './callAddresses';
import { findPhoneLineByCode } from './findPhoneLineByCode';

/** A team member's leg of the call: what they hear when they pick up, and their name when they press to take it. */
export type TeamMemberLeg = { parentCallSid: string; teamNumber: string; lineCode: string };

/** What a team member hears on picking up a call that is ringing the team. */
export async function screenTeamMember(service: SupabaseClient, leg: TeamMemberLeg, origin: string): Promise<string> {
	const line = await findPhoneLineByCode(service, leg.lineCode);
	if (line === null) return hangUpScript;
	return screeningScript(line.name, callStepAddress(origin, CallSteps.answered, line.lineCode));
}

/** A team member who pressed to take the call is put through, and the call log notes who took it. */
export async function takeCallForTeamMember(service: SupabaseClient, leg: TeamMemberLeg, digits: string): Promise<string> {
	if (!isPressToAnswer(digits)) return hangUpScript;
	const line = await findPhoneLineByCode(service, leg.lineCode);
	const people = line?.putThroughPeople ?? [];
	const teamMember = people.find((person) => person.number === leg.teamNumber);
	await logCallAnsweredBy(service, leg.parentCallSid, teamMember?.name ?? leg.teamNumber);
	return connectScript;
}
