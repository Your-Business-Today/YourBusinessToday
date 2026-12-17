import type { PhoneLine } from './phoneLine';
import { isOfficeOpen } from './officeHours';

/** The way a call that reaches YBT goes: to the team first, or straight to the voice agent, and why. */
export const CallWays = {
	rangTheTeam: 'rang_the_team',
	outOfHours: 'out_of_hours',
	agentOnly: 'agent_only'
} as const;

export type CallWay = (typeof CallWays)[keyof typeof CallWays];

/** The numbers rung before the agent answers, in the order they were added. */
export function ringGroupOf(line: PhoneLine): string[] {
	return line.putThroughPeople.filter((person) => person.isRungFirst).map((person) => person.number);
}

/** How a call to the line goes at a moment: the agent alone when the line rings nobody first, else by the office's hours. */
export function wayForCall(line: PhoneLine, moment: Date): CallWay {
	const { ringing, closures } = line;
	const ringGroup = ringGroupOf(line);
	const isRingingSetUp = ringing.ringSeconds !== null && ringGroup.length > 0;
	if (!isRingingSetUp) return CallWays.agentOnly;
	return isOfficeOpen(ringing, closures, moment) ? CallWays.rangTheTeam : CallWays.outOfHours;
}
