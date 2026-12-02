import { invoicedLabel, clientManager, scoreboardSteps, type ScoreboardStep, type ScoreboardStepName } from './scoreboardSteps';
import type { ScoreboardWeek } from './scoreboardWeek';

/** A figure for the week the scoreboard reports, and for all time up to the end of it. */
export type WeekAndToDate = { week: number; toDate: number };

export type ScoreboardCounts = Record<ScoreboardStepName, WeekAndToDate>;

/** One line of the scoreboard; stalled when nothing moved through it in the week while firms waited at it. */
export type ScoreboardLine = WeekAndToDate & { label: string; owner: string; isStalled: boolean };

/** The Monday scoreboard: the week, a line for each step of the journey, and the money invoiced outside Jewel. */
export type SalesScoreboard = { week: ScoreboardWeek; lines: ScoreboardLine[]; invoiced: WeekAndToDate & { label: string; owner: string } };

function isStalled(step: ScoreboardStep, counts: ScoreboardCounts): boolean {
	const count = counts[step.name];
	const hasMoved = count.week > 0;
	if (hasMoved) return false;
	if (step.follows === null) return true;
	const waitingCount = counts[step.follows].toDate - count.toDate;
	return waitingCount > 0;
}

function lineOf(step: ScoreboardStep, counts: ScoreboardCounts): ScoreboardLine {
	const { label, owner } = step;
	return { ...counts[step.name], label, owner, isStalled: isStalled(step, counts) };
}

/** The scoreboard made from the week's counts and the money, the steps in the order a sale moves. */
export function salesScoreboardOf(week: ScoreboardWeek, counts: ScoreboardCounts, invoiced: WeekAndToDate): SalesScoreboard {
	const lines = scoreboardSteps.map((step) => lineOf(step, counts));
	return { week, lines, invoiced: { ...invoiced, label: invoicedLabel, owner: clientManager.name } };
}
