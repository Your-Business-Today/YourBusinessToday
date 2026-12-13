import type { ShellWording } from '../shellWordingType';

export const englishShellWording: ShellWording = {
	sectionsLabel: 'Trade Ready sections',
	tools: {
		refundCheck: 'Refund check',
		checklist: 'My checklist',
		expenses: 'Expenses',
		grossStatus: 'Gross status',
		makingTaxDigital: 'MTD',
		invoice: 'Invoice',
		statements: 'Statements',
		setUp: 'Get set up',
		keyDates: 'Key dates',
		whoToCall: 'Who to call',
		account: 'My account'
	},
	pageTitle: 'Trade Ready: free CIS checklist and tools for subcontractors | Your Business Today',
	pageDescription:
		'Free plain-English tools for UK construction subcontractors: check your CIS refund and get a checklist ranked by money at stake. No sign-up, nothing leaves your phone.',
	sourceLine: (checkedOn) => `Source: GOV.UK, checked ${checkedOn}`,
	sourcesLine: (checkedOn, taxYear) => `Source: GOV.UK, checked ${checkedOn}. Tax year ${taxYear}.`,
	stillToVerify: '(still to verify)',
	guidanceOnly: (region, checkedOn) =>
		`Trade Ready gives general guidance, not tax advice. It does not file anything with HMRC and is not HMRC software. Figures are for ${region}. Every figure is checked against GOV.UK; last checked ${checkedOn}.`,
	region: 'England, Wales and Northern Ireland',
	languageLabel: 'Language',
	translationNote: null
};
