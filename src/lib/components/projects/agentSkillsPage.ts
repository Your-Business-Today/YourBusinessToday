import { projectHref, projectSegments } from './projectAddresses';
import { projectPages, type ProjectPageLink } from './projectPages';

const agentSkillsLabel = 'Agent skills';

/** Who is looking: only the team sees a product's agent skills, which are YBT's own look at the client. */
export type AgentSkillsViewer = { isStaff: boolean; isAdmin: boolean };

/** A product's top tabs with Agent skills at the end for the team; an internal project and everyone else see them unchanged. */
export function withAgentSkillsPage(links: ProjectPageLink[], projectId: string, viewer: AgentSkillsViewer, isInternalProject: boolean): ProjectPageLink[] {
	const isTeam = viewer.isStaff || viewer.isAdmin;
	if (!isTeam || isInternalProject) return links;
	const agentSkills = { key: projectPages.agentSkills, label: agentSkillsLabel, href: projectHref(projectId, projectSegments.agentSkills) };
	return [...links, agentSkills];
}
