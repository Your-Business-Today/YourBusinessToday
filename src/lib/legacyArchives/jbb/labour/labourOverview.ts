import { labourAbsenceOf } from './labourAbsences';
import { labourContractOf } from './labourContracts';
import { labourDayOf, labourWorkerOf, namedDaysOf, totalOf, type LabourWorker } from './labourDays';
import { isInMonth, monthFrom, monthStartOf } from './labourMonths';
import { costCodesOf, sitesOf, tradesOf, type OverviewCut } from './overviewCuts';
import { overviewWorkerOf, type OverviewWorker } from './overviewWorkers';
import { signOffsOfMonth, type LabourSignOff } from './labourSignOffs';

/** The export's rows the overview reads, by table. */
export type OverviewRows = {
	workers: Record<string, string>[];
	timesheets: Record<string, string>[];
	absences: Record<string, string>[];
	contracts: Record<string, string>[];
	signOffs: Record<string, string>[];
	costCentres: Record<string, string>[];
	projects: Record<string, string>[];
};

/** The labour overview for one month, as the portal showed it. */
export type LabourOverview = {
	month: string;
	projectedSpend: number;
	timeOffCost: number;
	workedDays: number;
	workers: OverviewWorker[];
	sites: OverviewCut[];
	costCodes: OverviewCut[];
	signOffs: LabourSignOff[];
};

/** The month's overview: every active worker's projection, the days by site and by cost code, and the weeks signed off. */
export function labourOverviewOf(rows: OverviewRows, month: string): LabourOverview {
	const allWorkers = rows.workers.map(labourWorkerOf);
	const rates = new Map(allWorkers.map((worker) => [worker.workerId, worker.hourlyRate]));
	const days = namedDaysOf(rows.timesheets.map((fields) => labourDayOf(fields, rates))).filter((day) => isInMonth(day.day, month));
	const absences = rows.absences.map(labourAbsenceOf).filter((absence) => isInMonth(absence.day, month));
	const reading = { days, absences, contracts: rows.contracts.map(labourContractOf), nextMonthStart: monthStartOf(monthFrom(month, 1)) };
	const workers = activeByName(allWorkers).map((worker) => overviewWorkerOf(worker, reading));
	return {
		month,
		projectedSpend: totalOf(workers.map((worker) => worker.projectedCost)),
		timeOffCost: totalOf(workers.map((worker) => worker.timeOffCost)),
		workedDays: totalOf(workers.map((worker) => worker.workedDays)),
		workers,
		sites: sitesOf(days, new Map(rows.projects.map((fields) => [fields.ProjectId ?? '', fields.Name ?? '']))),
		costCodes: costCodesOf(days, tradesOf(rows.costCentres)),
		signOffs: signOffsOfMonth(rows.signOffs, monthStartOf(month), new Map(allWorkers.map((worker) => [worker.workerId, worker.name])))
	};
}

/** The active workers, A–Z by name, as the overview and the planner listed them. */
export function activeByName(workers: LabourWorker[]): LabourWorker[] {
	return workers.filter((worker) => worker.isActive).sort((first, second) => first.name.localeCompare(second.name));
}
