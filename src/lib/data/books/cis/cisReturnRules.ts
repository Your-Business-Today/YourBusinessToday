import { sharedConstructionIndustryScheme } from '$lib/data/taxCalculator/constructionRules';

const { taxMonthEndsOnDay, statementDueDaysAfterTaxMonth } = sharedConstructionIndustryScheme;

/** The day of the month a tax month's return is due by, and the day its deductions are due to HMRC when paid electronically. */
export const cisDueDays = { returnDueDay: taxMonthEndsOnDay + statementDueDaysAfterTaxMonth, electronicPaymentDueDay: 22 } as const;

/** The shapes HMRC writes the contractor's own references in, as the form's patterns take them (migration 0452 holds the same patterns). */
export const cisContractorPatternSources = {
	employerReference: '^[0-9]{3}/[A-Z0-9]{1,10}$',
	accountsOfficeReference: '^[0-9]{3}P[A-Z][0-9]{7}[0-9X]$',
	uniqueTaxpayerReference: '^[0-9]{10}$'
} as const;

export const cisContractorPatterns = {
	employerReference: new RegExp(cisContractorPatternSources.employerReference),
	accountsOfficeReference: new RegExp(cisContractorPatternSources.accountsOfficeReference),
	uniqueTaxpayerReference: new RegExp(cisContractorPatternSources.uniqueTaxpayerReference)
} as const;

export const cisReturnRefusals = {
	employerReferenceMisshapen: 'employerReference is the PAYE reference as HMRC writes it, three digits, a slash and up to ten letters or digits, such as 123/AB45678.',
	accountsOfficeReferenceMisshapen: 'accountsOfficeReference is 13 characters as HMRC writes it, such as 123PA00012345.',
	referenceNotTenDigits: 'uniqueTaxpayerReference is the 10 digits of the contractor’s UTR, with no spaces.',
	filedAlready: (month: string) => `The return for ${month} is marked filed already, so it stands as it was filed.`,
	monthNotOver: (month: string) => `The tax month ${month} has not ended yet, so its return cannot be filed.`,
	paidIntoFiledMonth: (month: string) =>
		`The CIS return for ${month} is marked filed, so no bill with CIS taken can be paid into it; pay it on a day in a month not yet filed.`
} as const;
