import { projectReviewSkill } from './skills/projectReviewSkill';
import { createPortalSkill } from './skills/createPortalSkill';
import { portalDriftSkill } from './skills/portalDriftSkill';
import { serviceCostsSkill } from './skills/serviceCostsSkill';
import type { AgentSkill } from './agentSkill';

/** Every agent skill YBT serves. Adding one is a file in skills/ and a line here; the tab, the facts and the actions read this list. */
export const agentSkills: AgentSkill[] = [projectReviewSkill, createPortalSkill, portalDriftSkill, serviceCostsSkill];

export const everyAgentSkillKey = agentSkills.map((skill) => skill.key);

export function findAgentSkill(key: string): AgentSkill | null {
	return agentSkills.find((skill) => skill.key === key) ?? null;
}

export const agentSkillKeyRefusal = `The skill must be one of: ${everyAgentSkillKey.join(', ')}.`;

export function reportLinkRefusal(skill: AgentSkill): string {
	return `A run of the ${skill.title} needs the link to its report.`;
}
