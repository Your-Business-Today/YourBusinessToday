const separatorsInAVatNumber = /[\s.-]/g;
const ukCountryPrefix = /^GB/i;
const nineDigits = /^\d{9}$/;

/** The nine-digit number HMRC's VAT API knows a company by, read from its VAT number as kept, or null when it holds none. */
export function vatRegistrationNumberOf(vatNumber: string): string | null {
	const digits = vatNumber.replace(separatorsInAVatNumber, '').replace(ukCountryPrefix, '');
	if (!nineDigits.test(digits)) return null;
	return digits;
}
