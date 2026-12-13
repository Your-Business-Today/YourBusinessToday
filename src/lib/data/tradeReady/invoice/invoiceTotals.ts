import { roundToPence } from '$lib/data/books/money';
import { vatRateRules } from '$lib/data/taxCalculator/vatRules';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import { amountTypedIn } from '../tradeReadyFormatting';
import { invoiceCisChoices, invoiceVatChoices, lineKinds, type InvoiceCis, type InvoiceLine, type InvoiceVat } from './invoiceDraft';

export type InvoiceTotals = {
	labour: number;
	materials: number;
	net: number;
	vatRate: number;
	vat: number;
	reverseChargeVat: number;
	total: number;
	cisRate: number;
	cis: number;
	due: number;
};

export type InvoiceTerms = { lines: InvoiceLine[]; cis: InvoiceCis; vat: InvoiceVat };

/** CIS is taken off the labour only; under the reverse charge the VAT is shown for the customer to pay HMRC, not added. */
export function invoiceTotalsFor({ lines, cis, vat }: InvoiceTerms, rules: TaxYearRules): InvoiceTotals {
	const labour = amountOfKind(lines, lineKinds.labour);
	const materials = amountOfKind(lines, lineKinds.materials);
	const net = roundToPence(labour + materials);
	const { standardRate: vatRate } = vatRateRules;
	const vatOnNet = roundToPence(net * vatRate);
	const addedVat = vat === invoiceVatChoices.standard ? vatOnNet : 0;
	const total = roundToPence(net + addedVat);
	const cisRate = cisRateFor(cis, rules);
	const cisTaken = roundToPence(labour * cisRate);
	return {
		labour,
		materials,
		net,
		vatRate,
		vat: addedVat,
		reverseChargeVat: vat === invoiceVatChoices.reverseCharge ? vatOnNet : 0,
		total,
		cisRate,
		cis: cisTaken,
		due: roundToPence(total - cisTaken)
	};
}

function amountOfKind(lines: InvoiceLine[], kind: InvoiceLine['kind']): number {
	const amounts = lines.filter((line) => line.kind === kind).map((line) => amountTypedIn(line.amount) ?? 0);
	return roundToPence(amounts.reduce((sum, amount) => sum + amount, 0));
}

function cisRateFor(cis: InvoiceCis, rules: TaxYearRules): number {
	const { registeredRate, unregisteredRate } = rules.constructionIndustryScheme;
	if (cis === invoiceCisChoices.gross) return 0;
	return cis === invoiceCisChoices.unregistered ? unregisteredRate : registeredRate;
}
