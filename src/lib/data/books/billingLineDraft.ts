import { lineVatRatePercents, type LineVatRate } from '$lib/data/vat/lineVatRates';
import type { LineVatChoice } from '$lib/data/vat/lineVatChoice';
import { moneyOfLines } from './linesWithVat';
import type { MoneyWithVat } from '$lib/data/vat/lineVat';

const leftEmpty = '';

/** One line of a schedule as the form holds it while a person types: every figure as it was typed, and its VAT rate. */
export type BillingLineDraft = {
	description: string;
	quantity: string;
	unitPrice: string;
	incomeAccountId: string;
	costCentreId: string;
	vatRate: LineVatRate;
	buysReceptionistMinutes?: boolean;
};

/** A new line, posting to the income account the books offer first, at the VAT rate a new line starts at. */
export function blankLineDraft(incomeAccountId: string, vat: LineVatChoice): BillingLineDraft {
	return { description: leftEmpty, quantity: '1', unitPrice: leftEmpty, incomeAccountId, costCentreId: leftEmpty, vatRate: vat.defaultRate };
}

/** What lines come to as typed, VAT and all, on a schedule or a draft invoice, or null while a figure is not yet a number. */
export function linesTotal(lines: BillingLineDraft[]): MoneyWithVat | null {
	const isEveryFigureTyped = lines.every((line) => line.quantity !== leftEmpty && line.unitPrice !== leftEmpty);
	if (!isEveryFigureTyped) return null;
	const priced = lines.map((line) => ({ quantity: Number(line.quantity), unitPrice: Number(line.unitPrice), vatPercent: lineVatRatePercents[line.vatRate] }));
	const total = moneyOfLines(priced);
	return Number.isFinite(total.gross) ? total : null;
}

/** Lines as create_invoice and the schedule actions take them: every figure as typed, an empty cost centre none. */
export function fieldsOfLines(lines: BillingLineDraft[]): Record<string, unknown>[] {
	return lines.map((line) => ({ ...line, costCentreId: line.costCentreId === leftEmpty ? null : line.costCentreId }));
}
