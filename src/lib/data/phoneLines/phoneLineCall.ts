import type { AgentOpening } from './agentOpening';
import type { CallWay } from './callWay';

/** How a call that rang the team ended: a person answered, nobody did and the agent took it, or the caller rang off. */
export const CallOutcomes = {
	answered: 'answered',
	missed: 'missed',
	callerHungUp: 'caller_hung_up'
} as const;

export type CallOutcome = (typeof CallOutcomes)[keyof typeof CallOutcomes];

/** One call that reached a line through YBT, as the call log keeps it. */
export type PhoneLineCall = {
	id: string;
	lineCode: string;
	caller: string;
	way: CallWay;
	outcome: CallOutcome | null;
	answeredBy: string | null;
	answeredSeconds: number | null;
	startedAt: string;
};

/** What the phone network says of a call as it reaches YBT. */
export type ArrivingCall = { callSid: string; caller: string; lineNumber: string };

/** A call for the receptionist to take: how it opens, and who could not be reached when the call has come back from being passed on. */
export type CallToTake = { callSid: string; caller: string; opening: AgentOpening; personNotReached: string | null };
