import type { DeductionChoice } from '../deductionChoices';

export type Choice = { label: string; detail: string };

export type RefundWording = {
	heading: string;
	lead: string;
	plainCis: string;
	paidLabel: string;
	paidHint: string;
	rateLabel: string;
	rateChoices: Record<DeductionChoice, Choice>;
	exactToggle: string;
	exactLabel: string;
	costsLabel: string;
	costsHint: string;
	typeToSee: string;
	owed: string;
	owe: string;
	nothingEitherWay: string;
	tiedUp: string;
	tiedUpDetail: string;
	lostIfNothingDone: string;
	lostDetail: (lateFiling: string, daily: string, years: number) => string;
	yourTax: string;
	yourTaxDetail: (taxYear: string) => string;
	deducted: string;
	claimAdvice: string;
	oweAdvice: string;
	guidance: string;
	example: (refund: string) => string;
	startChecklist: string;
	openChecklist: string;
	checklistPromise: string;
	workingsHeading: string;
	workingRows: {
		profit: string;
		personalAllowance: string;
		taxableProfit: string;
		incomeTax: string;
		class4: string;
		due: string;
		deducted: string;
		difference: string;
	};
	class2Note: (smallProfitsThreshold: string, weeklyRate: string) => string;
};
