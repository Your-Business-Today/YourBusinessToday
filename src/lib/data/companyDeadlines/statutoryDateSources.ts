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
