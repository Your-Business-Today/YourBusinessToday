/** Whether the agent opens with the line's missed-call greeting, with its own greeting as it does out of hours, or by saying who could not be reached. */
export const AgentOpenings = { missedCall: 'missed_call', ownGreeting: 'own_greeting', notReached: 'not_reached' } as const;

export type AgentOpening = (typeof AgentOpenings)[keyof typeof AgentOpenings];
