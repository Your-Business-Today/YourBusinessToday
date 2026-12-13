import type { ExpensesWording } from '../expensesWordingType';
import { englishExpenseItems } from './englishExpenseItems';

export const englishExpensesWording: ExpensesWording = {
	heading: 'What you can claim',
	lead: 'Put in rough yearly figures for what you pay for work and see what it saves you. Nothing leaves your phone.',
	tradeLabel: 'Your trade',
	forYourTrade: 'For your trade',
	everyTrade: 'Every trade',
	gettingToSite: 'Getting to site',
	perYear: '£ a year',
	milesLabel: 'Work miles in your own car or van this year',
	milesHint: ({ firstRate, firstMiles, laterRate }) =>
		`${firstRate} a mile for the first ${firstMiles} miles, then ${laterRate}. Covers fuel, insurance and wear. Travel from home to a site is usually allowed when each site is temporary.`,
	milesUnit: 'miles',
	items: englishExpenseItems,
	total: 'Your costs add up to',
	typeToSee: 'Put in what you spend to see what it saves you.',
	mileageRow: 'Mileage claim',
	mileageDetail: (miles) => `${miles} miles at the GOV.UK rates. Included in the total.`,
	saved: 'Tax and National Insurance saved',
	savedDetail: (pay, payFrom) => `Compared with claiming nothing, on about ${pay} a year paid to you (${payFrom}).`,
	payFromAnswer: 'the middle of your pay bracket, a rough guess',
	payFromGuess: 'a rough guess until you answer the checklist questions',
	mileageAndVan: 'Mileage and van costs both put in',
	mileageAndVanDetail: 'For each vehicle, claim the mileage rate or its real costs, not both. Fine if they are different vehicles.',
	tradingAllowance: 'Trading allowance instead',
	tradingAllowanceDetail: (allowance, saving) =>
		`Your costs are under ${allowance}, so you can claim a flat ${allowance} instead. That saves about ${saving}. You cannot claim both.`,
	limitedCompany:
		'You work through a company, so the company claims these costs, not you, and the saving shown is worked out as if you were self-employed. Give this list to whoever does your company accounts.',
	useInRefundCheck: (total) => `Use ${total} in my refund check`,
	privateShare: 'Only claim the work share of anything you also use privately, such as a van or phone.',
	notAllowedHeading: 'Usually not allowed',
	notAllowed: [
		'Everyday clothes, even if you only wear them for work',
		'Parking and speeding fines',
		'Travel to a permanent base you go to every day',
		'Food and drink on a normal working day. Meals on an overnight work trip are usually allowed.',
		'Courses to learn a new trade. Updating skills for your current trade is allowed.',
		'The private share of anything you also use for personal things'
	],
	keepRecords: (years) => `Keep a photo of every receipt. HMRC can ask to see your records for ${years} years after the 31 January deadline.`,
	govukLink: 'What GOV.UK says you can claim'
};
