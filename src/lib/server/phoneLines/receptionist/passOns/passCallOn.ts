import type { SupabaseClient } from '@supabase/supabase-js';
import { ringTheTeamScript } from '$lib/data/phoneLines/callScripts';
import type { PhoneLine, PutThroughPerson } from '$lib/data/phoneLines/phoneLine';
import { PassOnOutcomes, type PassOnGiven } from '$lib/data/phoneLines/receptionist/passOn';
import { passOnRefusals } from '$lib/data/phoneLines/receptionist/passOnRules';
import { CallSteps, callStepAddress } from '../../calls/callAddresses';
import { findPhoneLineById } from '../../calls/findPhoneLineById';
import { giveLiveCallScript } from '../../calls/giveLiveCallScript';
import { isCallOnLine } from '../../phoneLineCallLog';
import { findReceptionistOnLine } from '../receptionistRecord';
import { keepPassOn, recordPassOnOutcome } from './passOnRecord';
import { readPeopleTakingCalls } from './readPeopleTakingCalls';

/** What the receptionist is told of a pass, for it to carry on with the caller. */
export type PassOnAnswer = { passed: boolean; note: string };

const usualRingSeconds = 20;

const passed: PassOnAnswer = { passed: true, note: 'They are being rung now. Say nothing more.' };
const cannotPass: PassOnAnswer = { passed: false, note: passOnRefusals.callNotKnown };
const notTakingCalls: PassOnAnswer = { passed: false, note: 'Not put through: they are not taking calls now. Say so and offer to take a message.' };
const passedBefore: PassOnAnswer = { passed: false, note: 'Not put through: this call has been passed on once already. Offer to take a message.' };
const notRung: PassOnAnswer = { passed: false, note: 'Not put through: their phone could not be rung. Apologise and offer to take a message.' };

async function findLineTakingCall(service: SupabaseClient, lineId: string, callSid: string): Promise<PhoneLine | null> {
	const receptionist = await findReceptionistOnLine(service, lineId);
	if (receptionist === null || !receptionist.isAnswering) return null;
	const isOnLine = await isCallOnLine(service, callSid, lineId);
	return isOnLine ? findPhoneLineById(service, lineId) : null;
}

function personNamed(people: PutThroughPerson[], name: string): PutThroughPerson | undefined {
	const asked = name.toLowerCase();
	return people.find((person) => person.name.toLowerCase() === asked);
}

function ringPersonScript(line: PhoneLine, person: PutThroughPerson, origin: string): string {
	const { ringing } = line;
	return ringTheTeamScript({
		lineNumber: line.number,
		numbers: [person.number],
		ringSeconds: ringing.ringSeconds ?? usualRingSeconds,
		afterRingingAddress: callStepAddress(origin, CallSteps.passingEnded),
		screeningAddress: callStepAddress(origin, CallSteps.screening, line.lineCode)
	});
}

/**
 * Passes a caller from the receptionist to the person it named, when they are on the line's list and taking calls now.
 * The live call leaves the receptionist and rings them; a call is passed on once, and any other ask is refused in words
 * the receptionist can act on.
 */
export async function passCallOn(service: SupabaseClient, lineId: string, given: PassOnGiven, origin: string, moment: Date): Promise<PassOnAnswer> {
	const line = await findLineTakingCall(service, lineId, given.callSid);
	if (line === null) return cannotPass;
	const people = await readPeopleTakingCalls(service, line, moment);
	const person = personNamed(people, given.personName);
	if (person === undefined) return notTakingCalls;
	const isFirstPass = await keepPassOn(service, lineId, { ...given, personName: person.name });
	if (!isFirstPass) return passedBefore;
	const isRinging = await giveLiveCallScript(given.callSid, ringPersonScript(line, person, origin));
	if (isRinging) return passed;
	await recordPassOnOutcome(service, given.callSid, PassOnOutcomes.notRung, null);
	return notRung;
}
