import { keptDayOf, numberOf } from './labourFigures';

/** One contracted number of days a month, from the day it took effect. */
export type LabourContract = { workerId: string; daysPerMonth: number; effectiveFrom: string };

/** A contract from its archived WorkerContracts row. */
export function labourContractOf(fields: Record<string, string>): LabourContract {
	return { workerId: fields.WorkerId ?? '', daysPerMonth: numberOf(fields.ContractedDaysPerMonth), effectiveFrom: keptDayOf(fields.EffectiveFrom) };
}

/** The days a month a worker was contracted for in the month starting on the day given: the latest contract in effect before the month ended, else none. */
export function contractedDaysOf(contracts: LabourContract[], workerId: string, nextMonthStart: string): number {
	const inEffect = contracts
		.filter((contract) => contract.workerId === workerId && contract.effectiveFrom < nextMonthStart)
		.sort((first, second) => first.effectiveFrom.localeCompare(second.effectiveFrom));
	return inEffect.at(-1)?.daysPerMonth ?? numberOf('');
}
