import type { BreachDecisionKind } from './dataBreachRules';

/** A breach as it was first recorded. */
export type DataBreach = { id: string; foundAt: string; whatHappened: string; whoIsAffected: string; recordedByName: string; recordedAt: string };

/** What was added to a breach after it was recorded. */
export type BreachCorrection = { id: string; correction: string; addedByName: string; addedAt: string };

/** One decision to tell the ICO or not, with its reason. */
export type BreachDecision = { id: string; decision: BreachDecisionKind; reason: string; toldIcoAt: string | null; decidedByName: string; decidedAt: string };

/** A breach with everything added to it since, oldest first; the latest decision is the one in force. */
export type BreachRecord = DataBreach & { corrections: BreachCorrection[]; decisions: BreachDecision[] };

/** Who wrote a row of the breach log, by account and by name as it stood. */
export type BreachWriter = { accountId: string; name: string };

export function decisionInForce(record: Pick<BreachRecord, 'decisions'>): BreachDecision | null {
	return record.decisions.at(-1) ?? null;
}
