import { invoiceLineTotal } from './customerBalance';
import { sumMoney } from './money';

const leftEmpty = '';

/** One line of a schedule as the form holds it while a person types: every figure as it was typed. */
export type BillingLineDraft = { description: string; quantity: string; unitPrice: string; incomeAccountId: string; costCentreId: string };

/** A new line, posting to the income account the books offer first. */
export function blankLineDraft(incomeAccountId: string): BillingLineDraft {
	return { description: leftEmpty, quantity: '1', unitPrice: leftEmpty, incomeAccountId, costCentreId: leftEmpty };
}

/** What lines come to as typed, on a schedule or a draft invoice, or null while a figure is not yet a number. */
export function linesTotal(lines: BillingLineDraft[]): number | null {
	const amounts = lines.map((line) => invoiceLineTotal(Number(line.quantity), Number(line.unitPrice)));
	const isEveryFigureTyped = lines.every((line) => line.quantity !== leftEmpty && line.unitPrice !== leftEmpty);
	const isEveryAmountANumber = amounts.every((amount) => Number.isFinite(amount));
	if (!isEveryFigureTyped || !isEveryAmountANumber) return null;
	return sumMoney(amounts);
}

/** Lines as create_invoice and the schedule actions take them: every figure as typed, an empty cost centre none. */
export function fieldsOfLines(lines: BillingLineDraft[]): Record<string, unknown>[] {
	return lines.map((line) => ({ ...line, costCentreId: line.costCentreId === leftEmpty ? null : line.costCentreId }));
}
