import type { DeductionAnswer, PayBracket, Trade, VatAnswer, WorkingArrangement } from '../checklistAnswers';
import type { ChecklistGroup, ItemStatus } from '../checklistItemTypes';
import type { StakeReason } from '../checklistStakes';
import type { ChecklistFigures } from '../checklistFigures';
import type { Choice } from './refundWordingType';

export type StakeWording = Record<StakeReason, (figures: ChecklistFigures) => string>;

export type QuestionsWording = {
	questionCount: (number: number, total: number) => string;
	back: string;
	trade: { question: string; choices: Record<Trade, Choice> };
	workingArrangement: { question: string; choices: Record<WorkingArrangement, Choice> };
	payBracket: { question: string; hint: string; choices: Record<PayBracket, Choice> };
	deduction: { question: string; choices: Record<DeductionAnswer, Choice> };
	vat: { question: string; choices: Record<VatAnswer, Choice> };
};

export type BasisWording = {
	pay: string;
	payFrom: string;
	rate: string;
	workCosts: string;
	costsFrom: string;
};

export type ChecklistWording = {
	heading: string;
	lead: string;
	startingOut: string;
	notSureHowYouWork: string;
	biggestItem: string;
	inPlace: (sorted: number, shown: number) => string;
	daysTo: (days: number, deadline: string) => string;
	basis: (figures: BasisWording) => string;
	fromRefundCheck: string;
	fromYourAnswer: string;
	yourFigure: string;
	ourGuess: (share: string) => string;
	useOwnFigures: string;
	changeAnswers: string;
	goToPlan: string;
	stopsYouWorking: string;
	stopsYouWorkingLead: string;
	sortedCount: (count: number) => string;
	allSorted: string;
	planHeading: string;
	planLead: string;
	print: string;
	howToSortIt: string;
	rankLabel: (rank: number) => string;
	statusLabel: string;
	statuses: Record<ItemStatus, string>;
	groups: Record<ChecklistGroup, string>;
	stakes: StakeWording;
};
