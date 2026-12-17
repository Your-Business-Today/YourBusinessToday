import { preOnboardingLimits } from './preOnboardingRules';
import * as choices from './tapCardChoices';

/** A few typed words beside a card, for what its list does not hold; never required. */
export type TypedBox = { key: string; label: string; longest: number };

/** One question on one screen: pick one, or tick several, of its choices, with "Not sure" always offered. */
export type TapCard = { key: string; number: number; question: string; choices: readonly string[]; isMultiple: boolean; typedBox: TypedBox | null };

const typedChoice = (key: string, label: string): TypedBox => ({ key, label, longest: preOnboardingLimits.longestTypedChoice });

const pickOne = (number: number, key: string, question: string, options: readonly string[], typedBox: TypedBox | null = null): TapCard => ({
	key,
	number,
	question,
	choices: options,
	isMultiple: false,
	typedBox
});

const tickAll = (number: number, key: string, question: string, options: readonly string[], typedBox: TypedBox): TapCard => ({
	...pickOne(number, key, question, options, typedBox),
	isMultiple: true
});

const areaCard = (key: string, area: string): TapCard => pickOne(2, key, `How is ${area} going?`, choices.areaScores);

/** The five areas of question 2, each scored on its own card; the highest score is the one to fix first. */
export const scoredAreas = [
	{ key: 'financeScore', area: 'Finance' },
	{ key: 'operationsScore', area: 'Operations' },
	{ key: 'salesScore', area: 'Sales' },
	{ key: 'teamScore', area: 'Team' },
	{ key: 'complianceScore', area: 'Compliance and deadlines' }
] as const;

/** Nigel's twelve questions of 16 Dec 2026, one card a screen, in bands and never about turnover, profit or salaries. */
export const tapCards: TapCard[] = [
	pickOne(1, 'reasonForContact', 'What made you get in touch?', choices.reasonsForContact, typedChoice('reasonForContactOther', 'What made you get in touch')),
	...scoredAreas.map(({ key, area }) => areaCard(key, area.toLowerCase())),
	pickOne(3, 'trade', 'What does your business do?', choices.trades, typedChoice('tradeOther', 'What the business does')),
	pickOne(4, 'companyCount', 'How many companies do you trade through?', choices.companyCounts, typedChoice('companyNames', 'Their names, if you like')),
	pickOne(5, 'officePeople', 'How many people work in the office?', choices.officePeopleBands),
	pickOne(5, 'fieldPeople', 'How many work on site or on the road?', choices.fieldPeopleBands),
	pickOne(6, 'jobsPerMonth', 'How many jobs or orders a month?', choices.jobsPerMonthBands),
	pickOne(6, 'typicalJobValue', 'What is a typical job worth?', choices.jobValueBands),
	pickOne(7, 'adminHours', "How many hours a week go on admin you'd rather not do: booking, quoting, invoicing, chasing, paperwork?", choices.adminHoursBands),
	pickOne(8, 'adminDoneBy', 'Who does most of it?', choices.adminRoles),
	tickAll(9, 'systems', 'Which systems do you use?', choices.systemsInUse, typedChoice('systemsNamed', "What's it called, and what does it do?")),
	pickOne(10, 'daysToInvoice', 'How long from finishing a job to sending the invoice?', choices.daysToInvoiceBands),
	tickAll(11, 'timeBackAreas', 'Where would you most like to gain time back?', choices.timeBackAreas, {
		key: 'timeBackExample',
		label: 'One quick example, if you like',
		longest: preOnboardingLimits.longestSentence
	}),
	pickOne(12, 'decidedBy', 'Who decides on going ahead?', choices.deciders, typedChoice('decidedByOther', 'Who decides')),
	pickOne(12, 'decisionTiming', 'Is a date driving it?', choices.decisionTimings, typedChoice('decisionDate', 'The date'))
];

/** Who filled the cards in, asked on the last screen, so the lead's answers say whose they are. */
export const filledInBy: TypedBox = { key: 'filledInBy', label: 'Your name and role', longest: preOnboardingLimits.longestRole };

/** Every typed box on the page, the cards' and the last screen's. */
export const typedBoxes: TypedBox[] = [...tapCards.flatMap((card) => (card.typedBox === null ? [] : [card.typedBox])), filledInBy];

export const questionCount = tapCards.at(-1)?.number ?? 0;
