import { AgentPushOutcomes, type AgentPush, type AgentPushOutcome } from './agentPush';

const outcomeWords: Record<AgentPushOutcome, string> = {
	[AgentPushOutcomes.pushed]: 'Pushed to Ellie',
	[AgentPushOutcomes.alreadyLive]: 'Ellie already had it',
	[AgentPushOutcomes.refusedDrift]: 'Refused: Ellie was changed outside YBT',
	[AgentPushOutcomes.failed]: 'Failed, nothing changed',
	[AgentPushOutcomes.declined]: 'Declined'
};

/** How a push stands, in a person's words. */
export function agentPushOutcomeWords(outcome: AgentPushOutcome | null): string {
	return outcome === null ? 'Waiting for approval' : outcomeWords[outcome];
}

/** What a push changes, as one sentence. */
export function agentPushChangeWords(push: Pick<AgentPush, 'knownValue' | 'newValue'>): string {
	const from = push.knownValue === null ? 'a greeting YBT has not read' : `"${push.knownValue}"`;
	return `Greeting from ${from} to "${push.newValue}"`;
}
