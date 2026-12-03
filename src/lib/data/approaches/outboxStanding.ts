import { approachStates, type ApproachState } from './approachRules';

/** Where an approach that left the batch stands now: still waiting, answered, stopped, or never sent. */
export const outboxStandings = {
	sent: 'sent',
	replied: 'replied',
	declined: 'declined',
	optedOut: 'optedOut',
	failed: 'failed',
	withheld: 'withheld'
} as const;

export type OutboxStanding = (typeof outboxStandings)[keyof typeof outboxStandings];

/** What is known of one approach beyond its own state: whether its firm answered or asked to be left alone. */
export type OutboxFacts = { state: ApproachState; hasOptedOut: boolean; hasReplied: boolean; isSuppressed: boolean };

/** The standing of one approach; a firm that stopped us by its link counts before a reply, and a reply before silence. */
export function outboxStandingOf(facts: OutboxFacts): OutboxStanding {
	if (facts.state === approachStates.failed) return outboxStandings.failed;
	if (facts.state === approachStates.withheld) return outboxStandings.withheld;
	if (facts.hasOptedOut) return outboxStandings.optedOut;
	if (facts.hasReplied) return outboxStandings.replied;
	if (facts.isSuppressed) return outboxStandings.declined;
	return outboxStandings.sent;
}
