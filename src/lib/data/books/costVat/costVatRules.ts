import { everyLineVatRate, lineVatRatePercents, noVat, type LineVatRate } from '$lib/data/vat/lineVatRates';
import type { VatSetup } from '$lib/data/vat/vatSetup';
import { validateMoney } from '../moneyColumn';
import { noCostVat, vatWithinGross, type CostVat } from './costVat';

/** The VAT on a cost as the person gave it: the bill's rate and the VAT it shows, either left out. */
export type CostVatRequest = { vatRate: LineVatRate | null; vatAmount: number | null };

const nothing = 0;

export const costVatRateRefusal = `vatRate is one of ${everyLineVatRate.join(', ')}, as the supplier's bill charges it, or left out for no VAT.`;
const unregisteredRefusal =
	'carries no VAT these books can reclaim: the organisation is not VAT registered. Leave vatRate and vatAmount out, or set its VAT up first with change_vat_setup.';

/** The VAT fields as given, or why they cannot be read: never rounded or filled in. */
export function validateCostVatRequest(fields: Record<string, unknown>): CostVatRequest | string {
	const vatRate = fields.vatRate ?? null;
	if (vatRate !== null && !everyLineVatRate.includes(vatRate as LineVatRate)) return costVatRateRefusal;
	if (fields.vatAmount === undefined || fields.vatAmount === null) return { vatRate: vatRate as LineVatRate | null, vatAmount: null };
	const vatAmount = validateMoney('vatAmount', fields.vatAmount);
	if (typeof vatAmount === 'string') return vatAmount;
	return { vatRate: vatRate as LineVatRate | null, vatAmount };
}

/** The VAT the cost carries within its amount, worked from its rate when the bill's VAT was not given, or why it cannot. */
export function costVatOf(request: CostVatRequest, amount: number, setup: VatSetup): CostVat | string {
	const vatRate = request.vatRate ?? noVat;
	const isVatGiven = vatRate !== noVat || (request.vatAmount ?? nothing) > nothing;
	if (!setup.isVatRegistered) return isVatGiven ? `The cost ${unregisteredRefusal}` : noCostVat;
	const vatPercent = lineVatRatePercents[vatRate];
	if (vatPercent === nothing) return vatOutsideRateRefusal(request, vatRate) ?? { vatRate, vatPercent, vatAmount: nothing };
	const vatAmount = request.vatAmount ?? vatWithinGross(amount, vatPercent);
	return vatAmountRefusal(vatAmount, amount) ?? { vatRate, vatPercent, vatAmount };
}

function vatOutsideRateRefusal(request: CostVatRequest, vatRate: LineVatRate): string | null {
	if ((request.vatAmount ?? nothing) === nothing) return null;
	if (vatRate === noVat) return `vatAmount ${request.vatAmount} was given with no vatRate: give the rate the bill charges it at.`;
	return `A cost at the ${vatRate} rate carries no VAT; vatAmount ${request.vatAmount} was given.`;
}

function vatAmountRefusal(vatAmount: number, amount: number): string | null {
	if (vatAmount === nothing) return 'vatAmount is above zero at a rate that charges VAT; leave it out to have it worked from the amount.';
	if (vatAmount >= amount) return `vatAmount is part of the amount, so below ${amount}; ${vatAmount} was given.`;
	return null;
}
