import { standingWords } from '$lib/data/agentSkills/describeAgentSkillStanding';
import { formatBritishDate } from '$lib/data/britishDate';
import { readProjectsById } from '$lib/server/agentSkills/readProjectsById';
import { readAgentSkillsOnProjects, skillsWaitingToRun, type ProjectSkills } from '$lib/server/agentSkills/readAgentSkillsOnProjects';
import { objectSchema } from '../actionTypes';
import { reachableProjectIds } from '../projectAccess';
import { agentSkillGuidance } from './agentSkillGuidance';
import type { McpAction } from '../actionTypes';
import type { AgentSkillOnProject } from '$lib/data/agentSkills/agentSkillOnProject';

const nothingDue = 'Every agent skill is up to date on the projects you are on.';

export const agentSkillDueActions: McpAction[] = [
	{
		name: 'list_agent_skills_due',
		area: 'projects',
		audience: 'staff',
		isWrite: false,
		guidance: agentSkillGuidance,
		summary: 'every project you are on with an agent skill that is overdue or expected and never run',
		inputSchema: objectSchema({}),
		run: async (caller) => {
			const projects = await readProjectsById(caller.supabase, reachableProjectIds(caller));
			const waiting = skillsWaitingToRun(await readAgentSkillsOnProjects(caller.supabase, projects));
			if (waiting.length === 0) return nothingDue;
			return ['Agent skills waiting to run:', ...waiting.flatMap(projectLines)].join('\n');
		}
	}
];

function projectLines({ project, skills }: ProjectSkills): string[] {
	return skills.map((skill) => `- ${project.name} (id ${project.id}): ${skill.title} ${standingWords(skill.standing).toLowerCase()}${lastRunPhrase(skill)}.`);
}

function lastRunPhrase(skill: AgentSkillOnProject): string {
	const { lastRun } = skill;
	if (lastRun === null) return '';
	return `, last run ${formatBritishDate(lastRun.runAt)}`;
}
