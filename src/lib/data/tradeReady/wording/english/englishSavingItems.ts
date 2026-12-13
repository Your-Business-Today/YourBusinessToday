import type { ItemWording } from '../itemWordingType';

export const englishSavingItems: Record<'refund' | 'workCosts' | 'workAccount' | 'setAside', ItemWording> = {
	refund: {
		title: () => 'Check if you are owed a CIS refund',
		why: ({ figures }) =>
			`${figures.registeredRate} is often more than your real tax bill once your tax-free allowance and costs are counted. The difference comes back to you.`,
		how: () => 'Use the refund check. The refund is claimed on your Self Assessment tax return, so filing early means getting paid early.',
		toolLink: 'Open the refund check'
	},
	workCosts: {
		title: () => 'You track your work costs',
		why: ({ figures }) =>
			`Every £100 of costs you claim saves you at least ${figures.savingOnEveryHundredPounds} in tax and National Insurance. Costs you do not claim are lost for good.`,
		how: ({ figures }) =>
			`Keep receipts for tools, PPE, workwear, van costs, fuel, phone and training. In your own car or van you can claim ${figures.firstMilesRate} a mile for the first ${figures.firstMiles} miles instead of fuel. A photo on your phone is fine.`,
		toolLink: 'See what your trade can claim'
	},
	workAccount: {
		title: () => 'You use a separate account for work money',
		why: () => 'It makes your records simple and proves your income if HMRC asks. Gross status needs payments through a bank account anyway.',
		how: () => 'Open a second current account just for work. Get all contractors to pay into it and pay work costs out of it.'
	},
	setAside: {
		title: () => 'You put money aside for tax',
		why: () => 'A big bill in January catches out more subbies than anything else.',
		how: () =>
			'Move a set percentage of every payment into a separate savings pot the day it arrives. Your last tax calculation shows what the right figure is.'
	}
};
