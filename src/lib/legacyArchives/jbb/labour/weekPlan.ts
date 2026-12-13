import { activeByName } from './labourOverview';
import { labourAbsenceOf, type LabourAbsence } from './labourAbsences';
import { labourDayOf, labourWorkerOf, namedDaysOf, totalOf, type LabourDay, type LabourWorker } from './labourDays';
import { roundedToPence, wholePoundsOf } from './labourFigures';
import { weekdaysOf } from './labourWeeks';
import { planDayOf, type PlanDay } from './weekPlanDays';

/** One operative's week on the planner: each day, the planned days, the forecast at their day rate and the actual. */
export type PlanWorker = { workerId: string; name: string; dayRate: number; days: PlanDay[]; plannedDays: number; plannedCost: number; loggedDays: number; actualCost: number };

/** The week planner for one week, as the portal showed it. */
export type WeekPlan = { week: string; weekdays: string[]; workers: PlanWorker[]; plannedCost: number; plannedDays: number; notInDays: number; loggedDays: number; actualCost: number };

/** The export's rows the planner reads, by table. */
export type PlanRows = { workers: Record<string, string>[]; timesheets: Record<string, string>[]; absences: Record<string, string>[] };

/** The week's plan: every active operative Monday to Friday, in unless an absence was recorded. */
export function weekPlanOf(rows: PlanRows, week: string): WeekPlan {
	const allWorkers = rows.workers.map(labourWorkerOf);
	const rates = new Map(allWorkers.map((worker) => [worker.workerId, worker.hourlyRate]));
	const weekdays = weekdaysOf(week);
	const days = namedDaysOf(rows.timesheets.map((fields) => labourDayOf(fields, rates))).filter((day) => weekdays.includes(day.day));
	const absences = rows.absences.map(labourAbsenceOf).filter((absence) => weekdays.includes(absence.day));
	const workers = activeByName(allWorkers).map((worker) => planWorkerOf(worker, weekdays, days, absences));
	const planDays = workers.flatMap((worker) => worker.days);
	return {
		week,
		weekdays,
		workers,
		plannedCost: totalOf(workers.map((worker) => worker.plannedCost)),
		plannedDays: totalOf(workers.map((worker) => worker.plannedDays)),
		notInDays: planDays.filter((day) => !day.isIn).length,
		loggedDays: totalOf(workers.map((worker) => worker.loggedDays)),
		actualCost: totalOf(workers.map((worker) => worker.actualCost))
	};
}

function planWorkerOf(worker: LabourWorker, weekdays: string[], days: LabourDay[], absences: LabourAbsence[]): PlanWorker {
	const own = days.filter((day) => day.workerId === worker.workerId);
	const ownAbsences = absences.filter((absence) => absence.workerId === worker.workerId);
	const planDays = weekdays.map((weekday) => planDayOf(weekday, own.filter((day) => day.day === weekday), ownAbsences.find((absence) => absence.day === weekday)));
	const plannedDays = totalOf(planDays.map((day) => day.plannedDays));
	return {
		workerId: worker.workerId,
		name: worker.name,
		dayRate: worker.dayRate,
		days: planDays,
		plannedDays,
		plannedCost: roundedToPence(plannedDays * worker.dayRate),
		loggedDays: planDays.filter((day) => day.isLogged).length,
		actualCost: totalOf(planDays.map((day) => day.actualCost))
	};
}

const nothingLogged = 0;

/** A worker's actual for the week as the planner showed it: a dash until a day is logged. */
export function actualShownOf(worker: PlanWorker): string {
	if (worker.loggedDays === nothingLogged) return '—';
	return wholePoundsOf(worker.actualCost);
}
