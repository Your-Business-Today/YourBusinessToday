import { everyVatRate, vatRates, vatRateWords, type VatRate } from './vatRates';

/** An organisation's VAT, set once in its setup: whether it is registered, its number, and the rate its lines start at. */
export type VatSetup = { isVatRegistered: boolean; vatNumber: string; defaultVatRate: VatRate };

/** Where an organisation stands until it sets its VAT up: not registered, so its invoices carry none. */
export const notVatRegistered: VatSetup = { isVatRegistered: false, vatNumber: '', defaultVatRate: vatRates.standard };

/** A UK VAT registration number as HMRC issues it: GB, then 9 digits, or 12 for a branch. */
export const ukVatNumberPattern = /^GB(\d{9}|\d{12})$/;

export const longestVatNumber = 20;

export const vatNumberRefusal = 'vatNumber is a UK VAT registration number: GB then 9 or 12 digits, with no spaces, such as GB123456789';
export const registeredWithoutNumberRefusal = 'a VAT registered organisation must give its VAT number: GB then 9 or 12 digits';
export const vatRateRefusal = `defaultVatRate is one of ${everyVatRate.join(', ')}`;
export const registeredRefusal = 'isVatRegistered is true or false';

function vatNumberChecked(isVatRegistered: boolean, given: unknown): string | { value: string } {
	const vatNumber = given ?? '';
	if (typeof vatNumber !== 'string' || vatNumber.length > longestVatNumber) return vatNumberRefusal;
	if (vatNumber === '') return isVatRegistered ? registeredWithoutNumberRefusal : { value: '' };
	return ukVatNumberPattern.test(vatNumber) ? { value: vatNumber } : vatNumberRefusal;
}

/** The VAT setup as given, or the refusal of the first part that does not fit: never filled in, trimmed or guessed. */
export function validateVatSetup(input: Record<string, unknown>): VatSetup | string {
	const { isVatRegistered, defaultVatRate } = input;
	if (typeof isVatRegistered !== 'boolean') return registeredRefusal;
	const vatNumber = vatNumberChecked(isVatRegistered, input.vatNumber);
	if (typeof vatNumber === 'string') return vatNumber;
	const isKnownRate = everyVatRate.includes(defaultVatRate as VatRate);
	if (!isKnownRate) return vatRateRefusal;
	return { isVatRegistered, vatNumber: vatNumber.value, defaultVatRate: defaultVatRate as VatRate };
}

/** The setup as one line: what a person, or their Claude, is told. */
export function describeVatSetup({ isVatRegistered, vatNumber, defaultVatRate }: VatSetup): string {
	if (!isVatRegistered) return 'Not VAT registered: its invoices carry no VAT.';
	const number = vatNumber === '' ? 'not set' : vatNumber;
	return `VAT registered, number ${number}; lines start at the ${vatRateWords[defaultVatRate].toLowerCase()}.`;
}
