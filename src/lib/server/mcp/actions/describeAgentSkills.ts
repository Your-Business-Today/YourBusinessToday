import { agentSkillCadenceLabels } from '$lib/data/agentSkills/agentSkillCadence';
import { lastRunWords, nextDueWords, standingWords } from '$lib/data/agentSkills/describeAgentSkillStanding';
import { formatBritishDate, formatUkDateTime } from '$lib/data/britishDate';
import { agentSkills, findAgentSkill } from '$lib/server/agentSkills/agentSkills';
import type { AgentSkillOnProject, AgentSkillRun } from '$lib/data/agentSkills/agentSkillOnProject';

const commandPrefix = '/';
const noRunsYet = 'No agent skill has been run on this project yet.';

/** Every skill YBT serves, with how often it starts and the command that runs it. */
export function describeEverySkill(): string {
	const lines = agentSkills.map(
		({ key, title, purpose, startingCadence, command }) =>
			`- ${key}: ${title}. ${purpose} Starts ${agentSkillCadenceLabels[startingCadence].toLowerCase()} where it fits. Command ${commandPrefix}${command.name}.`
	);
	return ['Agent skills:', ...lines].join('\n');
}

/** One skill on one project: how often, where it stands and its last run. */
export function describeSkillOnProject(skill: AgentSkillOnProject): string {
	const parts = [`- ${skill.key}: ${skill.title}. ${cadenceWords(skill)}. ${standingWords(skill.standing)}.`];
	const nextDue = nextDueWords(skill.standing);
	if (nextDue !== '') parts.push(`${nextDue}.`);
	parts.push(`${lastRunWords(skill.lastRun)}${outcomeWords(skill.lastRun)}`);
	return parts.join(' ');
}

function cadenceWords(skill: AgentSkillOnProject): string {
	const label = agentSkillCadenceLabels[skill.cadence];
	if (skill.cadenceSetAt === null) return `${label} (the skill's own starting cadence)`;
	return `${label} (set by ${skill.cadenceSetBy || 'someone'}, ${formatBritishDate(skill.cadenceSetAt)})`;
}

function outcomeWords(run: AgentSkillRun | null): string {
	if (run === null) return '.';
	const attention = run.needsAttention ? ' Needs attention.' : '';
	const report = run.reportUrl === '' ? '' : ` Report: ${run.reportUrl}`;
	return `: "${run.outcome}"${attention}${report}`;
}

/** A project's runs, newest first, one a line. */
export function describeRuns(runs: AgentSkillRun[]): string {
	if (runs.length === 0) return noRunsYet;
	return runs.map(describeRun).join('\n');
}

function describeRun(run: AgentSkillRun): string {
	const title = findAgentSkill(run.skillKey)?.title ?? run.skillKey;
	const attention = run.needsAttention ? ' Needs attention.' : '';
	const report = run.reportUrl === '' ? '' : ` Report: ${run.reportUrl}`;
	return `- ${formatUkDateTime(run.runAt)}: ${title} by ${run.runByName || 'someone'}. "${run.outcome}"${attention}${report}`;
}
