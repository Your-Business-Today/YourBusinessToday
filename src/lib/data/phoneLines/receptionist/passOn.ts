import { CallOutcomes } from '../phoneLineCall';

/** What the receptionist sends to pass its caller to someone. */
export const passOnFields = { callId: 'callId', phoneCallId: 'phoneCallId', person: 'person' } as const;

/** How passing a call on ended: as ringing the team ends, or the phone network never rang the person. */
export const PassOnOutcomes = { ...CallOutcomes, notRung: 'not_rung' } as const;

export type PassOnOutcome = (typeof PassOnOutcomes)[keyof typeof PassOnOutcomes];

/** A pass the receptionist asks for: its own call, the phone network's id of the same call, and the person named. */
export type PassOnGiven = { callId: string; callSid: string; personName: string };

/** A call the receptionist passed to someone; its outcome is null while the person is rung or spoken to. */
export type PassOn = { personName: string; outcome: PassOnOutcome | null; answeredSeconds: number | null };

function answeredWords({ personName, answeredSeconds }: PassOn): string {
	const length = answeredSeconds === null ? '' : ` for ${answeredSeconds} seconds`;
	return `Put through to ${personName}, who took the call${length}`;
}

const wordsByOutcome: Record<PassOnOutcome, (passOn: PassOn) => string> = {
	[PassOnOutcomes.answered]: answeredWords,
	[PassOnOutcomes.missed]: ({ personName }) => `${personName} was rung and did not take the call`,
	[PassOnOutcomes.callerHungUp]: ({ personName }) => `The caller rang off while ${personName} was rung`,
	[PassOnOutcomes.notRung]: ({ personName }) => `${personName} could not be rung`
};

/** Who a call was passed to and how it went, for the company's call log. */
export function passOnWords(passOn: PassOn): string {
	if (passOn.outcome === null) return `Put through to ${passOn.personName}`;
	return wordsByOutcome[passOn.outcome](passOn);
}

/** The person a call was passed to, or null when it was passed to nobody or their phone never rang. */
export function personRungOn(passOn: PassOn | null): string | null {
	if (passOn === null || passOn.outcome === PassOnOutcomes.notRung) return null;
	return passOn.personName;
}

/** What a caller hears first when the person they were passed to did not take the call. */
export function notReachedGreeting(personName: string): string {
	return `I'm sorry, ${personName} could not take your call. Would you like to leave a message?`;
}
