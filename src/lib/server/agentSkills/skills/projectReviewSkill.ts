import { agentSkillCadences } from '$lib/data/agentSkills/agentSkillCadence';
import { hasLiveSite } from './hasLiveSite';
import { projectReviewPrompt } from './projectReviewPrompt';
import type { AgentSkill } from '../agentSkill';

export const projectReviewKey = 'project_review';

/** The first agent skill: a client project read end to end, ending in one shareable report and a handover pack. */
export const projectReviewSkill: AgentSkill = {
	key: projectReviewKey,
	title: 'Project review',
	purpose:
		'Reads a client project end to end, its portal, its automation, its numbers against their sources and its board, ' +
		'and leaves one shareable report: what happened, what people were trying to do, whether the client is drifting from the agreed workflows, and what to change.',
	prompt: projectReviewPrompt,
	startingCadence: agentSkillCadences.weekly,
	isExpectedOn: hasLiveSite,
	needsReportLink: true,
	command: {
		name: 'ybt-review',
		title: 'YBT review: review a client project',
		description:
			'Run the Project review on one client project: its portal, automation, numbers and board read end to end, a report in the client’s brand, and the run recorded on the project.',
		text:
			'Run the Project review. If I named a project, find it with list_projects; if I did not, run list_agent_skills_due and ask me which. ' +
			'Then run read_agent_skill with the key project_review and that projectId, and follow every line of what it answers. ' +
			'Show me the report before you record anything, and record the run with record_agent_skill_run only once I have seen it.'
	}
};
