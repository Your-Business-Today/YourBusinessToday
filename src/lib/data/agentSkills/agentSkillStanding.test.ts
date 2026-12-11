import { describe, expect, it } from 'vitest';
import { agentSkillCadenceDays, agentSkillCadences, type RunningCadence } from './agentSkillCadence';
import { isWaitingToRun, standingOf } from './agentSkillStanding';

const lastRun = '2026-12-01T09:00:00.000Z';
const runningCadences: RunningCadence[] = [agentSkillCadences.weekly, agentSkillCadences.monthly, agentSkillCadences.quarterly];

function daysAfterLastRun(days: number): Date {
	return new Date(Date.parse(lastRun) + days * 86_400_000 + 3_600_000);
}

describe('where an agent skill stands on a project', () => {
	it('is off when the project does not expect it, whatever ran before', () => {
		expect(standingOf(agentSkillCadences.off, lastRun, daysAfterLastRun(400))).toEqual({ kind: 'off' });
	});

	it('is never run, and waiting, when expected and no run is recorded', () => {
		const standing = standingOf(agentSkillCadences.weekly, null, daysAfterLastRun(0));
		expect(standing).toEqual({ kind: 'never_run' });
		expect(isWaitingToRun(standing)).toBe(true);
	});

	it.each(runningCadences)('is up to date on the last day %s allows and overdue by one the day after', (cadence) => {
		const allowed = agentSkillCadenceDays[cadence];
		const onTheLastDay = standingOf(cadence, lastRun, daysAfterLastRun(allowed));
		expect(onTheLastDay.kind).toBe('up_to_date');
		expect(isWaitingToRun(onTheLastDay)).toBe(false);
		const theDayAfter = standingOf(cadence, lastRun, daysAfterLastRun(allowed + 1));
		expect(theDayAfter).toEqual({ kind: 'overdue', daysOverdue: 1 });
		expect(isWaitingToRun(theDayAfter)).toBe(true);
	});

	it('is next due the cadence’s days after the last run', () => {
		expect(standingOf(agentSkillCadences.weekly, lastRun, daysAfterLastRun(2))).toEqual({ kind: 'up_to_date', nextDueAt: '2026-12-08T09:00:00.000Z' });
	});
});
