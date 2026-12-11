import { wholeDaysSince } from '$lib/data/ageInDays';
import { agentSkillCadences, agentSkillCadenceDays, type AgentSkillCadence } from './agentSkillCadence';

/** Where a skill stands on a project: switched off, never run, overdue by some days, or up to date until a day. */
export type AgentSkillStanding =
	| { kind: 'off' }
	| { kind: 'never_run' }
	| { kind: 'overdue'; daysOverdue: number }
	| { kind: 'up_to_date'; nextDueAt: string };

export type AgentSkillStandingKind = AgentSkillStanding['kind'];

export const agentSkillStandingKinds = {
	off: 'off',
	neverRun: 'never_run',
	overdue: 'overdue',
	upToDate: 'up_to_date'
} as const;

const millisecondsPerDay = 86_400_000;

/** The overdue rule: a skill is overdue once more whole days have passed since its last run than its cadence allows. */
export function standingOf(cadence: AgentSkillCadence, lastRunAt: string | null, now: Date): AgentSkillStanding {
	if (cadence === agentSkillCadences.off) return { kind: agentSkillStandingKinds.off };
	if (lastRunAt === null) return { kind: agentSkillStandingKinds.neverRun };
	const allowedDays = agentSkillCadenceDays[cadence];
	const daysSince = wholeDaysSince(lastRunAt, now);
	if (daysSince > allowedDays) return { kind: agentSkillStandingKinds.overdue, daysOverdue: daysSince - allowedDays };
	const nextDueAt = new Date(Date.parse(lastRunAt) + allowedDays * millisecondsPerDay).toISOString();
	return { kind: agentSkillStandingKinds.upToDate, nextDueAt };
}

/** Whether a standing wants someone to run the skill: overdue, or expected and never run. */
export function isWaitingToRun(standing: AgentSkillStanding): boolean {
	return standing.kind === agentSkillStandingKinds.overdue || standing.kind === agentSkillStandingKinds.neverRun;
}
