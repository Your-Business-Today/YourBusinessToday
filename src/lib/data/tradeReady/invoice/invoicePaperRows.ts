import { line, subtotal, total, type BreakdownRow } from '$lib/data/taxCalculator/breakdownRow';
import { formatMoney } from '$lib/data/taxCalculator/taxCalculatorFormatting';
import { amountTypedIn, formatRate } from '../tradeReadyFormatting';
import type { InvoiceLine, LineKind } from './invoiceDraft';
import type { InvoiceTotals } from './invoiceTotals';
import type { PaperWording } from '../wording/invoiceWordingType';

export function chargedRows(lines: InvoiceLine[], kinds: Record<LineKind, string>): BreakdownRow[] {
	const charged = lines.filter((charge) => charge.description.trim() !== '' || (amountTypedIn(charge.amount) ?? 0) > 0);
	return charged.map((charge) => {
		const kindName = kinds[charge.kind];
		const description = charge.description.trim() === '' ? kindName : `${charge.description} (${kindName})`;
		return line(description, formatMoney(amountTypedIn(charge.amount) ?? 0));
	});
}

export function totalRows(totals: InvoiceTotals, paper: PaperWording): BreakdownRow[] {
	const vatRate = formatRate(totals.vatRate);
	const vatRows = totals.vat > 0 ? [line(paper.vat(vatRate), formatMoney(totals.vat))] : [];
	const isCisTaken = totals.cis > 0;
	const cisRows = isCisTaken ? [line(paper.cis(formatRate(totals.cisRate), formatMoney(totals.labour)), `−${formatMoney(totals.cis)}`)] : [];
	return [
		line(paper.net, formatMoney(totals.net)),
		...vatRows,
		subtotal(paper.total, formatMoney(totals.total)),
		...cisRows,
		total(paper.due, formatMoney(totals.due))
	];
}
