import { isAnyLineCharged } from '$lib/data/billing/billedLineVat';
import type { DocumentLine } from '$lib/data/books/invoiceDocument';
import { lineFiguresOf, type LineFigure, type LineFigureKey } from '$lib/data/books/invoiceLineFigures';
import { chargedLineColumnWidths, lineColumnWidths } from './invoicePdfLayout';

/** A figure the lines table gives each line, at the width the page gives it. */
export type FigureColumn = LineFigure & { width: number };

const noWidth = 0;

/** The figures each line prints, each at its width: narrower when the invoice charges VAT, to make room for the rate and the VAT. */
export function figureColumnsOf(lines: DocumentLine[]): FigureColumn[] {
	const widths: Partial<Record<LineFigureKey, number>> = isAnyLineCharged(lines) ? chargedLineColumnWidths : lineColumnWidths;
	return lineFiguresOf(lines).map((figure) => ({ ...figure, width: widths[figure.key] ?? noWidth }));
}
