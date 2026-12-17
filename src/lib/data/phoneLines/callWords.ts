import type { PhoneLineRinging } from './phoneLine';
import { CallWays, type CallWay } from './callWay';
import { CallOutcomes, type CallOutcome } from './phoneLineCall';

const wayWords: Record<CallWay, string> = {
	[CallWays.rangTheTeam]: 'Rang the team',
	[CallWays.outOfHours]: 'Out of hours, to Ellie',
	[CallWays.agentOnly]: 'Straight to Ellie'
};

const outcomeWords: Record<CallOutcome, string> = {
	[CallOutcomes.answered]: 'Answered',
	[CallOutcomes.missed]: 'Missed, to Ellie',
	[CallOutcomes.callerHungUp]: 'Caller rang off'
};

export function callWayWords(way: CallWay): string {
	return wayWords[way];
}

/** What happened to a call in a word or two; a call that went straight to Ellie has no outcome of ringing. */
export function callOutcomeWords(outcome: CallOutcome | null): string {
	return outcome === null ? 'With Ellie' : outcomeWords[outcome];
}

/** How the line is answered, in a sentence for the page and the connector. */
export function ringingWords(ringing: PhoneLineRinging): string {
	if (ringing.ringSeconds === null) return 'Ellie answers every call straight away.';
	return (
		`Rings the team for ${ringing.ringSeconds} seconds, Monday to Friday ${ringing.opensAt} to ${ringing.closesAt}, ` +
		'then Ellie takes the call. Out of hours and on bank holidays Ellie answers straight away.'
	);
}
