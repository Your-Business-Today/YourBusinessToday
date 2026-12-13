import type { ChecklistWording } from '../checklistWordingType';
import { englishStakeWording } from './englishStakeWording';

export const englishChecklistWording: ChecklistWording = {
	heading: 'Your checklist',
	lead: 'Biggest money first. Sort the top one and the rest gets easier.',
	startingOut: 'You are just starting out, so begin with getting your tax reference and CIS registration, then work down the list.',
	notSureHowYouWork: 'You were not sure how you work, so this shows the self-employed checklist. If you have your own company, change your answers.',
	biggestItem: 'biggest item',
	inPlace: (sorted, shown) => `${sorted} of ${shown} in place`,
	daysTo: (days, deadline) => `${days} days to ${deadline.toLowerCase()}`,
	basis: ({ pay, payFrom, rate, workCosts, costsFrom }) =>
		`Figures use about ${pay} a year paid to you (${payFrom}), ${rate} taken off, and work costs of about ${workCosts} (${costsFrom}). Rough estimates, not advice.`,
	fromRefundCheck: 'from your refund check',
	fromYourAnswer: 'from your answer',
	yourFigure: 'your figure',
	ourGuess: (share) => `our rough guess of ${share}`,
	useOwnFigures: 'Use your own figures',
	changeAnswers: 'Change my answers',
	goToPlan: 'My action plan',
	stopsYouWorking: 'Stops you working',
	stopsYouWorkingLead: 'No money figure on these, but without them you do not get on site.',
	sortedCount: (count) => `Sorted: ${count} in place`,
	allSorted: 'Everything is in place. Check back each April when the rules and figures change.',
	planHeading: 'Your action plan',
	planLead: 'Everything not yet done, biggest money first.',
	print: 'Print or save as PDF',
	howToSortIt: 'How to sort it',
	rankLabel: (rank) => `Number ${rank}`,
	statusLabel: 'Status',
	statuses: { done: 'Done', notDone: 'Not done', unsure: 'Not sure' },
	groups: {
		gettingPaidRight: 'Getting paid right',
		taxYouCanSave: 'Tax you can save',
		deadlinesAndRules: 'Deadlines and rules',
		onSite: 'On site'
	},
	stakes: englishStakeWording
};
