import { contractedDaysOf, type LabourContract } from './labourContracts';
import { totalOf, type LabourDay, type LabourWorker } from './labourDays';
import { hoursToDays, roundedToPence } from './labourFigures';
import type { LabourAbsence } from './labourAbsences';

/** One worker's month on the overview: their day rate, contracted days, days worked and off, and projected cost. */
export type OverviewWorker = {
	workerId: string;
	name: string;
	dayRate: number;
	contractedDays: number;
	workedDays: number;
	daysOff: number;
	projectedCost: number;
	timeOffCost: number;
};

/** What the overview reads for one month. */
export type OverviewMonth = { days: LabourDay[]; absences: LabourAbsence[]; contracts: LabourContract[]; nextMonthStart: string };

/** A worker's month: contracted days at the day rate, less every day recorded off. */
export function overviewWorkerOf(worker: LabourWorker, month: OverviewMonth): OverviewWorker {
	const contractedDays = contractedDaysOf(month.contracts, worker.workerId, month.nextMonthStart);
	const worked = month.days.filter((day) => day.workerId === worker.workerId);
	const off = month.absences.filter((absence) => absence.workerId === worker.workerId);
	const daysOff = totalOf(off.map((absence) => absence.daysOff));
	return {
		workerId: worker.workerId,
		name: worker.name,
		dayRate: worker.dayRate,
		contractedDays,
		workedDays: hoursToDays(totalOf(worked.map((day) => day.hours))),
		daysOff,
		projectedCost: roundedToPence(Math.max(0, contractedDays - daysOff) * worker.dayRate),
		timeOffCost: roundedToPence(daysOff * worker.dayRate)
	};
}
