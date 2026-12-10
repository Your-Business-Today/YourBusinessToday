/** How often a project expects an agent skill to run: the four choices agent_skill_cadences (0336) accepts. */
export type AgentSkillCadence = 'weekly' | 'monthly' | 'quarterly' | 'off';

export const agentSkillCadences = {
	weekly: 'weekly',
	monthly: 'monthly',
	quarterly: 'quarterly',
	off: 'off'
} as const;

export const agentSkillCadenceOrder: AgentSkillCadence[] = ['weekly', 'monthly', 'quarterly', 'off'];

export const agentSkillCadenceLabels: Record<AgentSkillCadence, string> = {
	weekly: 'Weekly',
	monthly: 'Monthly',
	quarterly: 'Quarterly',
	off: 'Off'
};

export type RunningCadence = Exclude<AgentSkillCadence, 'off'>;

export const agentSkillCadenceDays: Record<RunningCadence, number> = {
	weekly: 7,
	monthly: 31,
	quarterly: 92
};

export function isAgentSkillCadence(value: unknown): value is AgentSkillCadence {
	return agentSkillCadenceOrder.some((cadence) => cadence === value);
}
