import { preOnboardingLimits } from './preOnboardingRules';

/** The kinds of typed box an answer is given in. */
export const answerKinds = { number: 'number', choice: 'choice', text: 'text' } as const;

/** One typed box on the answers page: a number with its most, one of a list of choices, or a few words. */
export type AnswerField =
	| { key: string; label: string; kind: 'number'; most: number }
	| { key: string; label: string; kind: 'choice'; choices: readonly string[] }
	| { key: string; label: string; kind: 'text'; longest: number };

/** One of the questions, about the business and its roles, never a named person; every one can be skipped. */
export type PreOnboardingQuestion = { number: number; question: string; fields: AnswerField[] };

const mostPeople = 10000;
const hoursInAWeek = 168;
const mostMonthlySpend = 100000;
const daysInAYear = 365;

const hours = (key: string, label: string): AnswerField => ({ key, label, kind: 'number', most: hoursInAWeek });
const pounds = (key: string, label: string): AnswerField => ({ key, label, kind: 'number', most: mostMonthlySpend });

export const salaryBands = ['Under £25,000', '£25,000 to £35,000', '£35,000 to £45,000', '£45,000 to £60,000', 'Over £60,000'] as const;
export const jobsPerMonthBands = ['Fewer than 10', '10 to 50', '50 to 200', 'More than 200'] as const;
export const jobValueBands = ['Under £500', '£500 to £5,000', '£5,000 to £50,000', 'Over £50,000'] as const;
export const yesOrNo = ['Yes', 'No'] as const;

/** The eight questions of the proposal of 1 Dec 2026, in any trade's words, each feeding a figure on the savings screen. */
export const preOnboardingQuestions: PreOnboardingQuestion[] = [
	{
		number: 1,
		question: 'How many people work in the business?',
		fields: [
			{ key: 'officeCount', label: 'In the office', kind: 'number', most: mostPeople },
			{ key: 'fieldCount', label: 'Out on jobs or with customers', kind: 'number', most: mostPeople }
		]
	},
	{
		number: 2,
		question: 'Roughly how many hours a week go on each of these?',
		fields: [
			hours('bookingHours', 'Booking work and appointments'),
			hours('quotingHours', 'Quoting and estimating'),
			hours('invoicingHours', 'Invoicing and chasing payment'),
			hours('paperworkHours', 'Paperwork, reports and certificates'),
			hours('customerUpdateHours', 'Answering customers asking where things stand'),
			hours('copyingHours', 'Copying information from one system to another')
		]
	},
	{
		number: 3,
		question: 'Which role does most of that, and what salary band is the role in?',
		fields: [
			{ key: 'busiestRole', label: 'The role, such as office manager', kind: 'text', longest: preOnboardingLimits.longestRole },
			{ key: 'busiestRoleBand', label: 'Salary band', kind: 'choice', choices: salaryBands }
		]
	},
	{
		number: 4,
		question: 'Which software do you pay for, and roughly how much a month? Leave blank what you do not have.',
		fields: [
			pounds('accountsSpend', 'Accounts (£ a month)'),
			pounds('jobManagementSpend', 'Job or practice management (£ a month)'),
			pounds('customerRecordsSpend', 'Customer records or CRM (£ a month)'),
			pounds('schedulingSpend', 'Scheduling or bookings (£ a month)'),
			pounds('formsSpend', 'Forms, documents or e-signing (£ a month)'),
			pounds('otherSoftwareSpend', 'Anything else (£ a month)')
		]
	},
	{
		number: 5,
		question: 'How many jobs a month, and what is a typical job worth?',
		fields: [
			{ key: 'jobsPerMonth', label: 'Jobs a month', kind: 'choice', choices: jobsPerMonthBands },
			{ key: 'typicalJobValue', label: 'A typical job', kind: 'choice', choices: jobValueBands }
		]
	},
	{
		number: 6,
		question: 'How many days from finishing a job to sending the invoice?',
		fields: [{ key: 'daysToInvoice', label: 'Days', kind: 'number', most: daysInAYear }]
	},
	{
		number: 7,
		question: 'Are you planning to hire in the office in the next 12 months?',
		fields: [
			{ key: 'isHiring', label: 'Hiring', kind: 'choice', choices: yesOrNo },
			{ key: 'hiringRole', label: 'For which role', kind: 'text', longest: preOnboardingLimits.longestRole }
		]
	},
	{
		number: 8,
		question: 'What went wrong most recently, and what would you fix first?',
		fields: [{ key: 'fixFirst', label: 'In a sentence', kind: 'text', longest: preOnboardingLimits.longestSentence }]
	}
];
