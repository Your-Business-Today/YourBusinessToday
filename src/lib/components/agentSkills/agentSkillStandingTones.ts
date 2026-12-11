import type { BadgeTone } from '$lib/components/site/badgeTones';
import type { AgentSkillStandingKind } from '$lib/data/agentSkills/agentSkillStanding';

/** The tone of each standing's badge, which always carries its words too. */
export const agentSkillStandingTones: Record<AgentSkillStandingKind, BadgeTone> = {
	up_to_date: 'positive',
	overdue: 'negative',
	never_run: 'warning',
	off: 'notStarted'
};
