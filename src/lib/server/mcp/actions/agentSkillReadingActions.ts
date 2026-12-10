import { agentSkillKeyRefusal, findAgentSkill } from '$lib/server/agentSkills/agentSkills';
import { readAgentSkillRuns } from '$lib/server/agentSkills/readAgentSkillRuns';
import { readAgentSkillsOnProject } from '$lib/server/agentSkills/readAgentSkillsOnProjects';
import { objectSchema, readOptionalText, readText } from '../actionTypes';
import { noReachableProject, reachableProject } from '../projectAccess';
import { agentSkillGuidance } from './agentSkillGuidance';
import { projectIdField, skillKeyField } from './agentSkillFields';
import { describeEverySkill, describeRuns, describeSkillOnProject } from './describeAgentSkills';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const reading = { area: 'projects', audience: 'staff', isWrite: false, guidance: agentSkillGuidance } as const;

export const agentSkillReadingActions: McpAction[] = [
	{
		...reading,
		name: 'list_agent_skills',
		summary: 'the agent skills YBT serves, or with a project each one’s standing there: how often it is expected, its last run and whether it is overdue',
		inputSchema: objectSchema({ projectId: projectIdField }),
		run: async (caller, input) => listSkills(caller, readOptionalText(input, 'projectId'))
	},
	{
		...reading,
		name: 'read_agent_skill',
		summary: 'an agent skill’s whole prompt, to follow line by line; with a project, first where it stands there and its last run',
		inputSchema: objectSchema({ key: skillKeyField, projectId: projectIdField }, ['key']),
		run: async (caller, input) => readSkill(caller, readText(input, 'key'), readOptionalText(input, 'projectId'))
	},
	{
		...reading,
		name: 'list_agent_skill_runs',
		summary: 'the last runs of agent skills on a project, newest first, each with its outcome and report link',
		inputSchema: objectSchema({ projectId: projectIdField, key: skillKeyField }, ['projectId']),
		run: async (caller, input) => listRuns(caller, readText(input, 'projectId'), readOptionalText(input, 'key'))
	}
];

async function listSkills(caller: McpCaller, projectId: string | null) {
	if (projectId === null) return describeEverySkill();
	const project = await reachableProject(caller, projectId);
	if (project === null) return noReachableProject;
	const skills = await readAgentSkillsOnProject(caller.supabase, project);
	return [`Agent skills on ${project.name}:`, ...skills.map(describeSkillOnProject)].join('\n');
}

async function readSkill(caller: McpCaller, key: string, projectId: string | null) {
	const skill = findAgentSkill(key);
	if (skill === null) return agentSkillKeyRefusal;
	if (projectId === null) return skill.prompt;
	const project = await reachableProject(caller, projectId);
	if (project === null) return noReachableProject;
	const skills = await readAgentSkillsOnProject(caller.supabase, project);
	const onProject = skills.find((each) => each.key === skill.key);
	const site = project.environmentUrl || 'no site address recorded';
	const repository = project.repositoryUrl || 'no repository recorded';
	const brief = [
		`Project: ${project.name} (id ${project.id}). Site: ${site}. Repository: ${repository}.`,
		onProject === undefined ? '' : describeSkillOnProject(onProject)
	].join('\n');
	return `${brief}\n\n${skill.prompt}`;
}

async function listRuns(caller: McpCaller, projectId: string, key: string | null) {
	const project = await reachableProject(caller, projectId);
	if (project === null) return noReachableProject;
	if (key !== null && findAgentSkill(key) === null) return agentSkillKeyRefusal;
	const runs = await readAgentSkillRuns(caller.supabase, project.id, key ?? undefined);
	return describeRuns(runs);
}
