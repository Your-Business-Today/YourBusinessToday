import { formatBritishDate } from '$lib/data/britishDate';
import { agentSkillStandingKinds, type AgentSkillStanding } from './agentSkillStanding';
import type { AgentSkillRun } from './agentSkillOnProject';

const oneDay = 1;

/** The standing in a few words, as the badge, the header and the connector all say it. */
export function standingWords(standing: AgentSkillStanding): string {
	if (standing.kind === agentSkillStandingKinds.off) return 'Off';
	if (standing.kind === agentSkillStandingKinds.neverRun) return 'Never run';
	if (standing.kind === agentSkillStandingKinds.upToDate) return 'Up to date';
	return `Overdue by ${daysPhrase(standing.daysOverdue)}`;
}

/** When the skill is next due, for a skill that is up to date; empty otherwise. */
export function nextDueWords(standing: AgentSkillStanding): string {
	if (standing.kind !== agentSkillStandingKinds.upToDate) return '';
	return `Next due ${formatBritishDate(standing.nextDueAt)}`;
}

export function lastRunWords(run: AgentSkillRun | null): string {
	if (run === null) return 'Not run yet on this project';
	return `Last run ${formatBritishDate(run.runAt)} by ${run.runByName || 'someone no longer named'}`;
}

function daysPhrase(days: number): string {
	if (days === oneDay) return 'one day';
	return `${days} days`;
}
