import { TimesheetStatus } from './archivedTimesheet';
import { isKeptTrue, keptDayOf, numberOf, roundedToPence, standardDayHours } from './labourFigures';

/** One worker as the labour cost pages read them: their name, rates and whether active. */
export type LabourWorker = { workerId: string; name: string; hourlyRate: number; dayRate: number; isActive: boolean };

/** One timesheet as the labour cost pages read it, its cost as the portal recorded it. */
export type LabourDay = {
	workerId: string;
	projectId: string;
	day: string;
	hours: number;
	costCode: string;
	status: string;
	cost: number;
};

/** A worker from their archived row. */
export function labourWorkerOf(fields: Record<string, string>): LabourWorker {
	const hourlyRate = numberOf(fields.HourlyRate);
	return {
		workerId: fields.WorkerId ?? '',
		name: fields.Name ?? '',
		hourlyRate,
		dayRate: hourlyRate * standardDayHours,
		isActive: isKeptTrue(fields.IsActive)
	};
}

/** A timesheet from its archived row: approved at its frozen cost, otherwise its hours at the worker's rate. */
export function labourDayOf(fields: Record<string, string>, hourlyRates: Map<string, number>): LabourDay {
	const status = fields.Status ?? TimesheetStatus.submitted;
	const hours = numberOf(fields.Hours);
	const workerId = fields.WorkerId ?? '';
	const isApproved = status === TimesheetStatus.approved;
	return {
		workerId,
		projectId: fields.ProjectId ?? '',
		day: keptDayOf(fields.WorkedOn),
		hours,
		costCode: fields.CostCode ?? '',
		status,
		cost: isApproved ? numberOf(fields.CostAmount) : roundedToPence(hours * (hourlyRates.get(workerId) ?? 0))
	};
}

/** Every timesheet that names a worker, as the cost pages count them. */
export function namedDaysOf(days: LabourDay[]): LabourDay[] {
	return days.filter((day) => day.workerId !== '');
}

/** The sum of a set of numbers. */
export function totalOf(amounts: number[]): number {
	return amounts.reduce((sum, amount) => sum + amount, 0);
}
