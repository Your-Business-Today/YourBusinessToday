import type { AgentSkillCadence } from '$lib/data/agentSkills/agentSkillCadence';
import type { Project } from '$lib/server/projects/projectRecord';
import type { YbtCommand } from '$lib/server/mcp/ybtCommand';

/**
 * A written prompt any Claude runs against one project over the connector. YBT serves the prompt and keeps the
 * record each run leaves; the reading, checking and writing are the person's own Claude's.
 */
export type AgentSkill = {
	key: string;
	title: string;
	purpose: string;
	prompt: string;
	startingCadence: AgentSkillCadence;
	isExpectedOn: (project: Project) => boolean;
	needsReportLink: boolean;
	command: YbtCommand;
};
