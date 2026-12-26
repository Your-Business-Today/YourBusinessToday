import { formatBritishDate } from '$lib/data/britishDate';
import type { PhoneLineClosure, PhoneLineRinging } from './phoneLine';
import { isAnsweredOnVapi } from './ringingRules';
import { CallWays, type CallWay } from './callWay';
import { CallOutcomes, type CallOutcome } from './phoneLineCall';

const wayWords: Record<CallWay, string> = {
	[CallWays.rangTheTeam]: 'Rang the team',
	[CallWays.outOfHours]: 'Out of hours, to the receptionist',
	[CallWays.agentOnly]: 'Straight to the receptionist'
};

const outcomeWords: Record<CallOutcome, string> = {
	[CallOutcomes.answered]: 'Answered',
	[CallOutcomes.missed]: 'Missed',
	[CallOutcomes.callerHungUp]: 'Caller rang off'
};

export function callWayWords(way: CallWay): string {
	return wayWords[way];
}

/** What happened to a call in a word or two; a call that went straight to the receptionist has no outcome of ringing. */
export function callOutcomeWords(outcome: CallOutcome | null): string {
	return outcome === null ? 'Receptionist' : outcomeWords[outcome];
}

function callOutRingingWords(ringSeconds: number, agentName: string): string {
	return (
		`A call-out line: rings the team for ${ringSeconds} seconds at any hour, then ${agentName} takes the call and the team is ` +
		`texted the message. On days the line is closed calls go straight to ${agentName}.`
	);
}

/** How the line is answered, in a sentence for the page and the connector. */
export function ringingWords(ringing: PhoneLineRinging): string {
	const agentName = isAnsweredOnVapi(ringing) ? 'Ellie' : 'the receptionist';
	if (ringing.ringSeconds === null) return `Every call goes straight to ${agentName}.`;
	if (ringing.isCallOutLine) return callOutRingingWords(ringing.ringSeconds, agentName);
	return (
		`Rings the team for ${ringing.ringSeconds} seconds, Monday to Friday ${ringing.opensAt} to ${ringing.closesAt}, ` +
		`then ${agentName} takes the call. Out of hours, on bank holidays and on days the line is closed calls go straight to ${agentName}.`
	);
}

/** The days a line is closed and why: "24 Dec 2026 to 1 Jan 2027, Christmas shutdown". */
export function closureWords(closure: Omit<PhoneLineClosure, 'id'>): string {
	const firstDay = formatBritishDate(closure.firstDay);
	const isOneDay = closure.firstDay === closure.lastDay;
	const days = isOneDay ? firstDay : `${firstDay} to ${formatBritishDate(closure.lastDay)}`;
	return `${days}, ${closure.reason}`;
}
