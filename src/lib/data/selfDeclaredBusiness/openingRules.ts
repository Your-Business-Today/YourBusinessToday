import { firstTermsFields, validateFirstTermsAcceptance, type FirstTermsAcceptanceGiven } from '$lib/data/leadFirstTerms/firstTermsAcceptanceRules';

/** Where an account nobody invited names its company and accepts the first terms for a business that connects by itself. */
export const openYourBusinessPath = '/open-your-business';

/** The limits of self_declared_businesses (0497), stated once for the page, its form and the migration. */
export const openingLimits = { companyNumberLength: 8, longestCompanyName: 160 } as const;

export const openingFields = { companyNumber: 'companyNumber', companyQuery: 'companyQuery', ...firstTermsFields } as const;

/** Every Companies House number is eight letters or digits, such as 01234567 or SC123456. */
const companyNumberShape = /^[A-Z0-9]{8}$/;

export const openingRefusals = {
	companyNumberMissing: 'Choose your company from the Companies House search first.',
	companyNumberShape: `A Companies House number is ${openingLimits.companyNumberLength} letters or digits, such as 01234567 or SC123456.`
} as const;

export type OpeningGiven = FirstTermsAcceptanceGiven & { companyNumber: string };

/** The company number, name and role checked against their columns, or the sentence saying which does not fit. Nothing is changed to fit. */
export function validateOpening(given: Record<string, string>): OpeningGiven | string {
	const companyNumber = (given[openingFields.companyNumber] ?? '').trim();
	if (companyNumber === '') return openingRefusals.companyNumberMissing;
	if (!companyNumberShape.test(companyNumber)) return openingRefusals.companyNumberShape;
	const acceptance = validateFirstTermsAcceptance(given);
	if (typeof acceptance === 'string') return acceptance;
	return { companyNumber, ...acceptance };
}

/** A company the Companies House search found, as the opening form offers it to choose. */
export type CompanyChoice = { companyNumber: string; name: string; address: string };
