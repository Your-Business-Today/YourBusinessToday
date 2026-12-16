import { daysBetween, utcDayOf } from '../projects/utcDays';
import type { ProgrammeBaselineTask } from './programmeBaselines';
import type { ProgrammeTask } from './programmeTasks';

/** One task whose end has moved later than its baseline, and whether it is what pushes completion. */
export type ProgrammeDelayEvent = {
	programmeTaskId: string;
	title: string;
	baselineEnd: string;
	plannedEnd: string;
	slipDays: number;
	isDrivingCompletion: boolean;
};

/** The programme measured against its latest baseline, as the portal's movement banner read it. */
export type ProgrammeMovement = {
	baselineCompletion: string | null;
	currentCompletion: string | null;
	completionSlipDays: number;
	delayEvents: ProgrammeDelayEvent[];
};

const latestOf = (days: string[]): string | null => (days.length === 0 ? null : days.reduce((latest, day) => (day > latest ? day : latest)));
const slipBetween = (from: string, to: string): number => daysBetween(utcDayOf(from), utcDayOf(to));

/** The live tasks compared with a baseline's snapshot of them: completion against completion, and every task that slipped. */
export function movementOf(tasks: ProgrammeTask[], baselineTasks: ProgrammeBaselineTask[]): ProgrammeMovement {
	const currentCompletion = latestOf(tasks.map((task) => task.plannedEnd));
	const baselineCompletion = latestOf(baselineTasks.map((baselined) => baselined.plannedEnd));
	const completionSlipDays = currentCompletion !== null && baselineCompletion !== null ? slipBetween(baselineCompletion, currentCompletion) : 0;
	const completion = { currentCompletion, completionSlipDays };
	const baselinedById = new Map(baselineTasks.map((baselined) => [baselined.programmeTaskId, baselined]));
	const delayEvents = tasks.flatMap((task) => delayEventsOf(task, baselinedById.get(task.programmeTaskId), completion));
	return { baselineCompletion, currentCompletion, completionSlipDays, delayEvents: delayEvents.sort((first, second) => second.slipDays - first.slipDays) };
}

type CompletionStanding = { currentCompletion: string | null; completionSlipDays: number };

function delayEventsOf(task: ProgrammeTask, baselined: ProgrammeBaselineTask | undefined, completion: CompletionStanding): ProgrammeDelayEvent[] {
	if (baselined === undefined) return [];
	const slipDays = slipBetween(baselined.plannedEnd, task.plannedEnd);
	if (slipDays <= 0) return [];
	const isDrivingCompletion = task.plannedEnd === completion.currentCompletion && completion.completionSlipDays > 0;
	const { programmeTaskId, title, plannedEnd } = task;
	return [{ programmeTaskId, title, baselineEnd: baselined.plannedEnd, plannedEnd, slipDays, isDrivingCompletion }];
}

/** How far a task has slipped past its baseline, in days; none when it has not. */
export function slipDaysOf(movement: ProgrammeMovement, programmeTaskId: string): number {
	return movement.delayEvents.find((delayEvent) => delayEvent.programmeTaskId === programmeTaskId)?.slipDays ?? 0;
}
