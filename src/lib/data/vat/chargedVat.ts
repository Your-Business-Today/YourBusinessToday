import { everyLineVatRate, lineVatRatePercents, noVat, type LineVatRate } from './lineVatRates';
import type { VatCharged } from './lineVat';
import type { VatSetup } from './vatSetup';

const unregisteredRefusal =
	'carries no VAT: the organisation is not VAT registered. Leave vatRate out, or set its VAT up first with change_vat_setup.';

/** Why a line's vatRate cannot be read, or null when it was left out or names one of the rates the line may carry. */
export function lineVatRateRefusal(name: string, given: unknown, rates: LineVatRate[] = everyLineVatRate): string | null {
	const isLeftOut = given === undefined || given === null;
	if (isLeftOut || rates.includes(given as LineVatRate)) return null;
	return `${name} vatRate is one of ${rates.join(', ')}, or left out for the organisation's default.`;
}

/** The VAT a line is charged: the rate given, or the organisation's default; none at all while it is not registered. */
export function chargedVatOf(name: string, given: LineVatRate | null, setup: VatSetup): VatCharged | string {
	const isRateGiven = given !== null && given !== noVat;
	if (!setup.isVatRegistered) return isRateGiven ? `${name} ${unregisteredRefusal}` : { vatRate: noVat, vatPercent: 0 };
	const vatRate = given ?? setup.defaultVatRate;
	return { vatRate, vatPercent: lineVatRatePercents[vatRate] };
}
