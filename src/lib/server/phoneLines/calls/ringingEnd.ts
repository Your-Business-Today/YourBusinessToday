import { CallOutcomes, type CallOutcome } from '$lib/data/phoneLines/phoneLineCall';

const callerRangOff = 'canceled';

/** How ringing ended, as the network reports it: the dial's status and how long the answered leg lasted. */
export type RingingEnd = { dialStatus: string; answeredSeconds: number | null };

/** How a call that rang someone ended, and how long a person spoke to the caller when one pressed to take it. */
export type RungCallEnding = { outcome: CallOutcome; answeredSeconds: number | null };

/** A voicemail that picks up never presses to take a call, so only a call someone is noted as taking was answered. */
export function endingOfRinging(answeredBy: string | null, ringingEnd: RingingEnd): RungCallEnding {
	const { dialStatus, answeredSeconds } = ringingEnd;
	if (answeredBy !== null) return { outcome: CallOutcomes.answered, answeredSeconds };
	const outcome = dialStatus === callerRangOff ? CallOutcomes.callerHungUp : CallOutcomes.missed;
	return { outcome, answeredSeconds: null };
}
