import { isAnyLineCharged } from '$lib/data/billing/billedLineVat';
import { lineVatRateShortWords } from '$lib/data/vat/lineVatRates';
import type { DocumentLine } from './invoiceDocument';
import { formatPoundsAndPence } from './money';

/** A figure an invoice's lines table gives each line, under its heading, as the PDF and the email both print it. */
export type LineFigure = { key: LineFigureKey; heading: string; figureOf: (line: DocumentLine) => string };

export type LineFigureKey = 'quantity' | 'unitPrice' | 'amount' | 'vatRate' | 'vat';

const quantity: LineFigure = { key: 'quantity', heading: 'Quantity', figureOf: (line) => String(line.quantity) };
const unitPrice: LineFigure = { key: 'unitPrice', heading: 'Unit price', figureOf: (line) => formatPoundsAndPence(line.unitPrice) };
const amountOf = (line: DocumentLine) => formatPoundsAndPence(line.amount);

const figuresWithoutVat: LineFigure[] = [quantity, unitPrice, { key: 'amount', heading: 'Amount', figureOf: amountOf }];

const figuresWithVat: LineFigure[] = [
	quantity,
	unitPrice,
	{ key: 'amount', heading: 'Before VAT', figureOf: amountOf },
	{ key: 'vatRate', heading: 'VAT rate', figureOf: (line) => lineVatRateShortWords[line.vatRate] },
	{ key: 'vat', heading: 'VAT', figureOf: (line) => formatPoundsAndPence(line.vat) }
];

/** The figures each line prints: its rate and VAT as well when any line of the invoice charges VAT. */
export function lineFiguresOf(lines: DocumentLine[]): LineFigure[] {
	if (isAnyLineCharged(lines)) return figuresWithVat;
	return figuresWithoutVat;
}
