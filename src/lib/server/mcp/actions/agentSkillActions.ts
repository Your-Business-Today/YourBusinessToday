import { agentSkillCadences, isAgentSkillCadence } from '$lib/data/agentSkills/agentSkillCadence';
import { nextDueWords } from '$lib/data/agentSkills/describeAgentSkillStanding';
import { formatUkDateTime } from '$lib/data/britishDate';
import { agentSkillKeyRefusal, findAgentSkill } from '$lib/server/agentSkills/agentSkills';
import { readAgentSkillsOnProject } from '$lib/server/agentSkills/readAgentSkillsOnProjects';
import { recordAgentSkillRun } from '$lib/server/agentSkills/recordAgentSkillRun';
import { setAgentSkillCadence } from '$lib/server/agentSkills/setAgentSkillCadence';
import { objectSchema, readOptionalFlag, readText } from '../actionTypes';
import { noReachableProject, reachableProject } from '../projectAccess';
import { agentSkillDueActions } from './agentSkillDueActions';
import { agentSkillGuidance } from './agentSkillGuidance';
import { agentSkillReadingActions } from './agentSkillReadingActions';
import { cadenceField, needsAttentionField, outcomeField, projectIdField, reportUrlField, skillKeyField } from './agentSkillFields';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const nothingRecorded = 'Nothing was recorded.';
const writing = { area: 'projects', audience: 'staff', isWrite: true, guidance: agentSkillGuidance } as const;

const agentSkillWritingActions: McpAction[] = [
	{
		...writing,
		name: 'record_agent_skill_run',
		summary: 'record that an agent skill has run on a project, with its one-line outcome and the link to its report; it becomes the project’s last run of the skill',
		inputSchema: objectSchema(
			{ projectId: projectIdField, key: skillKeyField, outcome: outcomeField, reportUrl: reportUrlField, needsAttention: needsAttentionField },
			['projectId', 'key', 'outcome']
		),
		run: async (caller, input) => recordRun(caller, input)
	},
	{
		...writing,
		name: 'set_agent_skill_cadence',
		summary: 'set how often a project expects an agent skill to run: weekly, monthly, quarterly or off',
		inputSchema: objectSchema({ projectId: projectIdField, key: skillKeyField, cadence: cadenceField }, ['projectId', 'key', 'cadence']),
		run: async (caller, input) => setCadence(caller, input)
	}
];

export const agentSkillActions: McpAction[] = [...agentSkillReadingActions, ...agentSkillDueActions, ...agentSkillWritingActions];

async function recordRun(caller: McpCaller, input: Record<string, unknown>) {
	const skill = findAgentSkill(readText(input, 'key'));
	if (skill === null) return `${agentSkillKeyRefusal} ${nothingRecorded}`;
	const project = await reachableProject(caller, readText(input, 'projectId'));
	if (project === null) return noReachableProject;
	const given = { outcome: readText(input, 'outcome'), reportUrl: readText(input, 'reportUrl'), needsAttention: readOptionalFlag(input, 'needsAttention') };
	const run = await recordAgentSkillRun(caller.supabase, { projectId: project.id, skill, runBy: caller.accountId }, given);
	if (typeof run === 'string') return `${run} ${nothingRecorded}`;
	const onProject = (await readAgentSkillsOnProject(caller.supabase, project)).find((each) => each.key === skill.key);
	const nextDue = onProject === undefined ? '' : nextDueWords(onProject.standing);
	return `Recorded: ${skill.title} run on ${project.name}, ${formatUkDateTime(run.runAt)}.${nextDue === '' ? '' : ` ${nextDue}.`}`;
}

async function setCadence(caller: McpCaller, input: Record<string, unknown>) {
	const skill = findAgentSkill(readText(input, 'key'));
	if (skill === null) return agentSkillKeyRefusal;
	const project = await reachableProject(caller, readText(input, 'projectId'));
	if (project === null) return noReachableProject;
	const onProject = (await readAgentSkillsOnProject(caller.supabase, project)).find((each) => each.key === skill.key);
	if (onProject === undefined) return agentSkillKeyRefusal;
	const cadence = await setAgentSkillCadence(caller.supabase, { projectId: project.id, skill: onProject, setBy: caller.accountId }, readText(input, 'cadence'));
	if (!isAgentSkillCadence(cadence)) return cadence;
	if (cadence === agentSkillCadences.off) return `${project.name} no longer expects the ${skill.title}.`;
	return `${project.name} now expects the ${skill.title} ${cadence}.`;
}
