import type { BusinessForm, GrossQuestion, GrossReply } from '../grossStatus/grossStatusAnswers';
import type { GrossTest, TestResult } from '../grossStatus/grossStatusCheck';

export type GrossQuestionWording = { question: string; hint: string };

export type TurnoverNeededFigures = { perPerson: string; people: number; form: BusinessForm; wholeBusiness: string };

export type GrossStatusWording = {
	heading: string;
	lead: string;
	formLabel: string;
	forms: Record<BusinessForm, string>;
	peopleLabel: Record<'partnership' | 'limitedCompany', string>;
	turnoverLabel: string;
	turnoverHint: Record<'soleTrader' | 'business', string>;
	replies: Record<GrossReply, string>;
	questions: Record<GrossQuestion, GrossQuestionWording>;
	tests: Record<GrossTest, string>;
	verdicts: Record<TestResult, { headline: string; detail: string }>;
	typeToSee: string;
	turnoverNeeded: string;
	turnoverNeededDetail: (figures: TurnoverNeededFigures) => string;
	closeCompany: (controllers: number, perPerson: string) => string;
	shortBy: string;
	kept: string;
	keptDetail: (eachMonth: string, rate: string) => string;
	applyHeading: string;
	apply: (helpline: string) => string;
	keepingHeading: string;
	keeping: (months: number) => string;
};
