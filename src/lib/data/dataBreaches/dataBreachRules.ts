/** The longest each written field of the breach log may be, as its column allows. */
export const dataBreachLimits = { longestWhatHappened: 5000, longestWhoIsAffected: 2000, longestCorrection: 5000, longestReason: 2000, longestName: 200 } as const;

/** What was decided about telling the ICO, as the decision column allows. */
export const breachDecisions = ['reported', 'not_reported'] as const;

export type BreachDecisionKind = (typeof breachDecisions)[number];

export const reportedDecision: BreachDecisionKind = 'reported';

export const breachDecisionLabels: Record<BreachDecisionKind, string> = { reported: 'Reported to the ICO', not_reported: 'Not reported' };
