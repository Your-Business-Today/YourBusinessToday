/** The settings of a line YBT pushes to its voice agent, each named as phone_line_agent_pushes.setting names it. */
export const AgentSettings = { greeting: 'first_message' } as const;

export type AgentSetting = (typeof AgentSettings)[keyof typeof AgentSettings];

/** How an approval went: pushed, found already live, refused because the agent was changed elsewhere, failed, or declined. */
export const AgentPushOutcomes = {
	pushed: 'pushed',
	alreadyLive: 'already_live',
	refusedDrift: 'refused_drift',
	failed: 'failed',
	declined: 'declined'
} as const;

export type AgentPushOutcome = (typeof AgentPushOutcomes)[keyof typeof AgentPushOutcomes];

/** A change to a line's agent asked to be pushed: what the agent was known to hold, what it is to hold, and how it went. */
export type AgentPush = {
	id: string;
	lineCode: string;
	lineName: string;
	setting: AgentSetting;
	knownValue: string | null;
	newValue: string;
	askedAt: string;
	outcome: AgentPushOutcome | null;
	note: string | null;
	decidedAt: string | null;
};

export const agentPushFields = { pushId: 'pushId' } as const;
