/** A rule a deadline is worked from: the gov.uk page that states it, its words, and the day they were read there. */
export type StatutoryDateSource = { url: string; rule: string; checkedOn: string };

export const statutoryDateSources = {
	corporationTaxPayment: {
		url: 'https://www.gov.uk/pay-corporation-tax',
		rule: 'You must pay your Corporation Tax 9 months and 1 day after the end of your accounting period.',
		checkedOn: '2026-12-10'
	},
	corporationTaxLargeCompanies: {
		url: 'https://www.gov.uk/pay-corporation-tax',
		rule: 'Companies with taxable profits above £1.5 million must pay their Corporation Tax in instalments.',
		checkedOn: '2026-12-10'
	},
	companyTaxReturn: {
		url: 'https://www.gov.uk/company-tax-returns',
		rule: 'The deadline for your tax return is 12 months after the end of the accounting period it covers.',
		checkedOn: '2026-12-10'
	},
	vatReturn: {
		url: 'https://www.gov.uk/submit-vat-return',
		rule: 'The deadline for submitting your return online is usually one calendar month and 7 days after the end of an accounting period. This is also the deadline for paying HMRC.',
		checkedOn: '2026-12-11'
	},
	payePayment: {
		url: 'https://www.gov.uk/pay-paye-tax',
		rule: 'Pay by the 22nd of the next tax month if you pay monthly, or the 22nd after the end of the quarter if you pay quarterly.',
		checkedOn: '2026-12-11'
	},
	cisReturn: {
		url: 'https://www.gov.uk/what-you-must-do-as-a-cis-contractor/file-your-monthly-returns',
		rule: 'The monthly return must reach HMRC by the 19th of every month following the last tax month.',
		checkedOn: '2026-12-11'
	},
	annualAccounts: {
		url: 'https://find-and-update.company-information.service.gov.uk/',
		rule: 'Read from the company’s record at Companies House: the date its next accounts are due.',
		checkedOn: '2026-12-10'
	},
	confirmationStatement: {
		url: 'https://find-and-update.company-information.service.gov.uk/',
		rule: 'Read from the company’s record at Companies House: the date its next confirmation statement is due.',
		checkedOn: '2026-12-10'
	}
} satisfies Record<string, StatutoryDateSource>;

/** A deadline's citation of the rule its date comes from: the page, and the day its words were read there. */
export function citing(source: StatutoryDateSource): { sourceUrl: string; ruleCheckedOn: string } {
	return { sourceUrl: source.url, ruleCheckedOn: source.checkedOn };
}
