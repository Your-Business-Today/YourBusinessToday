import type { KeyDatesWording } from '../keyDatesWordingType';
import { englishKeyDateKinds } from './englishKeyDateKinds';
import { englishMonthAndYear } from './englishMonths';

const ordinalSuffixes = ['th', 'st', 'nd', 'rd'];
const teensWithTh = { from: 11, to: 13 };
const tens = 10;
const hundreds = 100;

function englishOrdinal(day: number): string {
	const lastDigit = day % tens;
	const lastTwoDigits = day % hundreds;
	const isTeen = lastTwoDigits >= teensWithTh.from && lastTwoDigits <= teensWithTh.to;
	const suffix = isTeen ? ordinalSuffixes[0] : (ordinalSuffixes[lastDigit] ?? ordinalSuffixes[0]);
	return `${day}${suffix}`;
}

function englishDaysAway(daysAway: number): string {
	if (daysAway === 0) return 'today';
	if (daysAway === 1) return 'tomorrow';
	return `in ${daysAway} days`;
}

export const englishKeyDatesWording: KeyDatesWording = {
	heading: 'Key dates',
	lead: 'Every date a self-employed subbie needs, in the order they are coming up.',
	answerChecklist: 'Answer the checklist questions to see if Making Tax Digital dates apply to you.',
	nextLabel: 'Coming up next',
	nextIn: (title, daysAway) => `${title}, ${englishDaysAway(daysAway)}`,
	dayOf: (isoDate) => String(Number(isoDate.split('-')[2])),
	monthAndYearOf: englishMonthAndYear,
	datesLabel: 'Key dates, soonest first',
	kinds: englishKeyDateKinds,
	makingTaxDigitalTag: 'Making Tax Digital',
	statementDay: englishOrdinal,
	monthly: 'monthly',
	statementTitle: 'Your CIS statement is due',
	statementDetail: (days) => `Contractors must give you a statement within ${days} days of the tax month ending on the 5th.`,
	missedHeading: 'If you miss a deadline',
	missedRows: (figures) => [
		{
			label: 'Tax return late',
			detail: `${figures.lateFiling} straight away, even if you owe nothing`
		},
		{
			label: '3 months late',
			detail: `${figures.daily} a day, up to ${figures.mostInDaily}`
		},
		{
			label: '6 months late',
			detail: `${figures.sixMonthsLate} or ${figures.shareOfTax} of the tax due, whichever is more`
		},
		{
			label: '12 months late',
			detail: `Another ${figures.sixMonthsLate} or ${figures.shareOfTax}, sometimes more`
		},
		{
			label: 'Tax paid late',
			detail: `Interest from the day it was due, plus penalties. Under Making Tax Digital: ${figures.firstShare} at ${figures.firstAfterDays} days, another ${figures.secondShare} at ${figures.secondAfterDays} days, then ${figures.yearlyRate} a year.`
		}
	],
	pointsPenalty: (points, penalty) =>
		`If you are in Making Tax Digital, each late quarterly update earns a penalty point. At ${points} points you pay ${penalty}, and ${penalty} for every miss after that.`,
	missedAdvice: 'Missed a deadline? File as soon as you can and call HMRC: penalties can be cancelled if you had a good reason.'
};
