import type { MakingTaxDigitalVerdict } from '../makingTaxDigital/makingTaxDigitalCheck';
import type { ReadinessStep } from '../makingTaxDigital/readinessSteps';
import type { Choice } from './refundWordingType';

export type VerdictFigures = { taxYear: string; threshold: string; appliesFrom: string; daysAway: number };

export type MakingTaxDigitalWording = {
	heading: string;
	lead: string;
	limitedCompany: string;
	turnoverLabel: string;
	turnoverHint: string;
	rentLabel: string;
	rentHint: string;
	taxYearLabel: string;
	taxYearHint: string;
	qualifyingIncome: string;
	qualifyingIncomeDetail: string;
	verdicts: Record<MakingTaxDigitalVerdict, { headline: (figures: VerdictFigures) => string; detail: (figures: VerdictFigures) => string }>;
	typeToSee: string;
	nextUpdate: string;
	nextUpdateDetail: (dueOn: string, daysAway: number) => string;
	penalty: string;
	penaltyDetail: (points: number, penalty: string) => string;
	readyHeading: string;
	readyLead: string;
	readyScore: (ready: number, total: number) => string;
	steps: Record<Exclude<ReadinessStep, 'diary'>, Choice>;
	diary: { label: string; detail: (dueDays: string[]) => string };
};
