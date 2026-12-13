import { makingTaxDigitalPositionFor } from '$lib/data/taxCalculator/makingTaxDigitalPosition';
import { daysBetween, localDateFrom } from '$lib/data/taxCalculator/taxDates';
import { makingTaxDigitalStages, type MakingTaxDigitalStage } from '../makingTaxDigitalStages';

export type MakingTaxDigitalVerdict = 'inNow' | 'from' | 'notYet';

export type MakingTaxDigitalCheck = { verdict: MakingTaxDigitalVerdict; stage: MakingTaxDigitalStage; daysAway: number };

export type QualifyingIncome = { turnover: number | null; rent: number | null };

export const makingTaxDigitalVerdicts = {
	inNow: 'inNow',
	from: 'from',
	notYet: 'notYet'
} as const satisfies Record<MakingTaxDigitalVerdict, MakingTaxDigitalVerdict>;

export function qualifyingIncomeOf({ turnover, rent }: QualifyingIncome): number | null {
	if (turnover === null && rent === null) return null;
	return (turnover ?? 0) + (rent ?? 0);
}

/** When the tax return for the year chosen brings the person into Making Tax Digital, using the calculator's own test. */
export function makingTaxDigitalCheckFor(income: number | null, measuredOnTaxYear: string, today: Date): MakingTaxDigitalCheck | null {
	const stage = makingTaxDigitalStages.find((candidate) => candidate.measuredOnTaxYear === measuredOnTaxYear);
	if (stage === undefined || income === null) return null;
	const { appliesFrom, qualifyingIncomeOver, sourceUrl } = stage;
	const position = makingTaxDigitalPositionFor(income, { appliesFrom, qualifyingIncomeThreshold: qualifyingIncomeOver, sourceUrl });
	const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
	const daysAway = Math.round(daysBetween(startOfToday, localDateFrom(appliesFrom)));
	return { verdict: verdictFor(position.isBroughtInByThisIncome, daysAway), stage, daysAway };
}

function verdictFor(isBroughtIn: boolean, daysAway: number): MakingTaxDigitalVerdict {
	if (!isBroughtIn) return makingTaxDigitalVerdicts.notYet;
	return daysAway <= 0 ? makingTaxDigitalVerdicts.inNow : makingTaxDigitalVerdicts.from;
}
