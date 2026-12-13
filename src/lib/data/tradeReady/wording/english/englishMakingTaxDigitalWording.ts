import type { MakingTaxDigitalWording } from '../makingTaxDigitalWordingType';
import { englishReadinessSteps } from './englishReadinessSteps';

export const englishMakingTaxDigitalWording: MakingTaxDigitalWording = {
	heading: 'Are you ready for Making Tax Digital?',
	lead: 'Making Tax Digital for Income Tax means keeping your records in software and sending HMRC a short update every three months. Check when it starts for you, then get ready.',
	limitedCompany:
		'Your company is not in Making Tax Digital for Income Tax. It only applies to you personally if you also have self-employed or rental income.',
	turnoverLabel: 'Self-employed turnover for a full tax year',
	turnoverHint: 'Everything you were paid before CIS and before costs. Not your profit.',
	rentLabel: 'Rent from property, if any',
	rentHint: 'Before costs. Leave blank if none. Wages from a job do not count.',
	taxYearLabel: 'Which tax year is that for?',
	taxYearHint: 'HMRC decides using the tax return from two years before each start date.',
	qualifyingIncome: 'Your qualifying income',
	qualifyingIncomeDetail: 'Turnover plus rent, before costs.',
	verdicts: {
		inNow: {
			headline: () => 'You are in now',
			detail: ({ taxYear, threshold, appliesFrom }) => `Your ${taxYear} return shows more than ${threshold}, so you are in from ${appliesFrom}.`
		},
		from: {
			headline: ({ appliesFrom }) => `You are in from ${appliesFrom}`,
			detail: ({ taxYear, threshold, daysAway }) => `Your ${taxYear} return will show more than ${threshold}. That is ${daysAway} days away.`
		},
		notYet: {
			headline: () => 'Not from this year’s figure',
			detail: ({ taxYear, threshold, appliesFrom }) =>
				`For ${appliesFrom} HMRC needs more than ${threshold} on your ${taxYear} return. Check again with each new return.`
		}
	},
	typeToSee: 'Put in your turnover to see when you start.',
	nextUpdate: 'Next quarterly update due',
	nextUpdateDetail: (dueOn, daysAway) => `${dueOn}, in ${daysAway} days. The tax return itself is still due by 31 January.`,
	penalty: 'Penalty for late updates',
	penaltyDetail: (points, penalty) => `A point for each late update. At ${points} points you pay ${penalty}, and ${penalty} for each miss after that.`,
	readyHeading: 'Get ready',
	readyLead: 'Tick each one as you sort it. Saved on this phone only.',
	readyScore: (ready, total) => `${ready} of ${total} ready`,
	...englishReadinessSteps
};
