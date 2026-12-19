import { agentPushFields, AgentPushOutcomes, type AgentPushOutcome } from './agentPush';
import { agentPushRefusals } from './agentPushRefusals';
import { phoneLineFields, phoneLinePatterns } from './phoneLineLimits';
import { lineCodeRefusal } from './phoneLineRules';

/** What approving a push does once the agent's live value is read: send it, or settle it without sending anything. */
export const AgentPushSteps = { send: 'send', ...AgentPushOutcomes } as const;

export type AgentPushStep = typeof AgentPushSteps.send | AgentPushOutcome;

type PushAsked = { knownValue: string | null; newValue: string };

/**
 * The step a push takes against what the agent holds now. A value already live needs nothing sent. Otherwise the
 * agent must still hold what YBT last knew: anything else, or nothing known, was changed elsewhere and is not overwritten.
 */
export function agentPushStep(push: PushAsked, liveValue: string | null): AgentPushStep {
	if (liveValue === push.newValue) return AgentPushSteps.alreadyLive;
	const isAsKnown = push.knownValue !== null && liveValue === push.knownValue;
	return isAsKnown ? AgentPushSteps.send : AgentPushSteps.refusedDrift;
}

/** Whether a line's greeting differs from what its agent was last known to hold, so there is something to push. */
export function hasGreetingToPush(line: { greeting: string; greetingKnownOnAgent: string | null }): boolean {
	return line.greeting !== line.greetingKnownOnAgent;
}

/** The push named by the form or the connector, checked as an id, or the sentence saying it is not one. */
export function validateAgentPushId(given: Record<string, string>): string | { pushId: string } {
	const pushId = (given[agentPushFields.pushId] ?? '').trim();
	return phoneLinePatterns.uuid.test(pushId) ? { pushId } : agentPushRefusals.pushNotKnown;
}

/** The line named by the form or the connector, checked against its column, or the sentence saying what does not fit. */
export function validateAgentLineCode(given: Record<string, string>): string | { lineCode: string } {
	const lineCode = (given[phoneLineFields.lineCode] ?? '').trim();
	return lineCodeRefusal(lineCode) ?? { lineCode };
}
