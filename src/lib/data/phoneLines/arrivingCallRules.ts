import { phoneLinePatterns } from './phoneLineLimits';
import type { ArrivingCall } from './phoneLineCall';
import { lineCodeRefusal } from './phoneLineRules';

const callLimits = { longestCallSid: 64, longestCaller: 32 } as const;
const callSidPattern = /^[A-Za-z0-9]+$/;
const wholeSeconds = /^[0-9]+$/;
const unknownCaller = 'unknown';

/** A team member's leg of a call that is ringing the team, as the network describes it. */
export type TeamMemberLegGiven = { parentCallSid: string; teamNumber: string; lineCode: string };

/** Whether text is the phone network's id of a call, and fits the columns that keep one. */
export function isCallSid(callSid: string): boolean {
	return callSid.length <= callLimits.longestCallSid && callSidPattern.test(callSid);
}

function callerOf(from: string): string {
	if (from === '') return unknownCaller;
	return from.length <= callLimits.longestCaller ? from : unknownCaller;
}

/** The call as the network describes it, checked against the call log's columns, or null when it is not a call. */
export function validateArrivingCall(parameters: Record<string, string>): ArrivingCall | null {
	const callSid = parameters.CallSid ?? '';
	const lineNumber = parameters.To ?? '';
	if (!isCallSid(callSid) || !phoneLinePatterns.internationalNumber.test(lineNumber)) return null;
	return { callSid, caller: callerOf(parameters.From ?? ''), lineNumber };
}

/** A team member's leg, checked the same way, with the line named in the step's address; null when it is not one. */
export function validateTeamMemberLeg(parameters: Record<string, string>, lineCode: string): TeamMemberLegGiven | null {
	const parentCallSid = parameters.ParentCallSid ?? '';
	const teamNumber = parameters.To ?? '';
	const isLeg = isCallSid(parentCallSid) && phoneLinePatterns.internationalNumber.test(teamNumber);
	if (!isLeg || lineCodeRefusal(lineCode) !== null) return null;
	return { parentCallSid, teamNumber, lineCode };
}

/** How many seconds the answered leg lasted, or null when the network gives none. */
export function answeredSecondsOf(parameters: Record<string, string>): number | null {
	const seconds = parameters.DialCallDuration ?? '';
	return wholeSeconds.test(seconds) ? Number(seconds) : null;
}
