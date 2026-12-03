import { describe, expect, it } from 'vitest';
import { approachStates } from './approachRules';
import { outboxStandingOf, outboxStandings, type OutboxFacts } from './outboxStanding';

const quietSend: OutboxFacts = { state: approachStates.sent, hasOptedOut: false, hasReplied: false, isSuppressed: false };

describe('outboxStandingOf', () => {
	it('reads a sent email nobody has answered as sent', () => {
		expect(outboxStandingOf(quietSend)).toBe(outboxStandings.sent);
	});

	it('reads an interested reply as replied', () => {
		expect(outboxStandingOf({ ...quietSend, hasReplied: true })).toBe(outboxStandings.replied);
	});

	it('reads a firm put on the stop list without a reply or a stop link as declined', () => {
		expect(outboxStandingOf({ ...quietSend, isSuppressed: true })).toBe(outboxStandings.declined);
	});

	it('puts a stop by the link before anything else said of a sent email', () => {
		expect(outboxStandingOf({ ...quietSend, hasOptedOut: true, hasReplied: true, isSuppressed: true })).toBe(outboxStandings.optedOut);
	});

	it('keeps a failed or withheld email as it is, whatever the firm did since', () => {
		expect(outboxStandingOf({ ...quietSend, state: approachStates.failed, isSuppressed: true })).toBe(outboxStandings.failed);
		expect(outboxStandingOf({ ...quietSend, state: approachStates.withheld, isSuppressed: true })).toBe(outboxStandings.withheld);
	});
});
