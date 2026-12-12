import type { LeadQuote, LeadQuoteLine } from '$lib/data/leadQuoteRules';
import { quoteFeeWords } from '$lib/data/quotes/quoteFeeWords';
import { quoteTotalFactsOf } from '$lib/data/quotes/quoteTotalFacts';
import { a4Page, tableRowSpace, writingWidth } from '$lib/server/books/invoicePdf/invoicePdfLayout';
import { InvoicePdfSheet } from '$lib/server/books/invoicePdf/invoicePdfSheet';
import { factRowsOf, headingRowOf, partyRowsOf, penStyles, rowOf } from '$lib/server/books/invoicePdf/invoicePdfRows';
import type { PenStyle } from '$lib/server/books/invoicePdf/pdfPen';
import type { TextColumn } from '$lib/server/books/invoicePdf/textColumn';
import { quoteDatesWords } from '$lib/components/clients/quote/leadQuoteWords';
import type { QuoteDocument } from '../quoteDocument';

const stageShare = 0.6;
const stageWidth = writingWidth * stageShare;
const feeColumn = { x: a4Page.margin + stageWidth, width: writingWidth - stageWidth, isRightAligned: true };
const wholeWidth = { x: a4Page.margin, width: writingWidth };
const rightHalf = { x: a4Page.margin + writingWidth / 2, width: writingWidth / 2, isRightAligned: true };

/** A filed quote drawn as an A4 PDF in the seller's name: who it is from and for, its lines and their fees, its totals and its terms. */
export async function drawQuotePdf(document: QuoteDocument, quote: LeadQuote): Promise<Uint8Array> {
	const { seller, companyName } = document;
	const title = `Quote for ${companyName}, version ${quote.version}`;
	const sheet = await InvoicePdfSheet.open(title, seller.name, rowOf(`${title} from ${seller.name}, continued`, penStyles.muted));
	sheet.writeFlowing({ rows: partyRowsOf('From', seller), ...wholeWidth });
	sheet.space();
	const heading = [rowOf(`For ${companyName}`, penStyles.muted), rowOf(quote.title, penStyles.title), rowOf(quoteDatesWords(quote), penStyles.muted)];
	sheet.writeFlowing({ rows: heading, ...wholeWidth });
	writeParagraph(sheet, quote.introduction);
	sheet.space();
	writeLines(sheet, quote.lines);
	sheet.writeColumns([{ rows: factRowsOf(quoteTotalFactsOf(quote.lines), penStyles.strong), ...rightHalf }]);
	writeParagraph(sheet, quote.terms, 'Terms');
	return sheet.save();
}

function writeLines(sheet: InvoicePdfSheet, lines: LeadQuoteLine[]): void {
	sheet.writeColumns(rowColumns(['Stage or service', 'Fee'], penStyles.heading));
	sheet.rule();
	for (const [index, line] of lines.entries()) {
		const details = [line.delivers, line.timing].filter((part) => part !== '');
		const stage = [rowOf(`${index + 1}. ${line.name}`, penStyles.strong), ...details.map((part) => rowOf(part, penStyles.muted))];
		const columns: TextColumn[] = [{ rows: stage, ...wholeWidth, width: stageWidth }, { rows: [rowOf(quoteFeeWords(line), penStyles.body)], ...feeColumn }];
		sheet.makeRoomFor(sheet.heightOf(columns) + tableRowSpace);
		sheet.writeColumns(columns);
		sheet.space(tableRowSpace);
	}
	sheet.rule();
}

function rowColumns([stage, fee]: string[], style: PenStyle): TextColumn[] {
	return [{ rows: [rowOf(stage, style)], ...wholeWidth, width: stageWidth }, { rows: [rowOf(fee, style)], ...feeColumn }];
}

function writeParagraph(sheet: InvoicePdfSheet, text: string, heading: string | null = null): void {
	if (text === '') return;
	sheet.space();
	const opening = heading === null ? [] : [headingRowOf(heading)];
	sheet.writeFlowing({ rows: [...opening, rowOf(text, penStyles.body)], ...wholeWidth });
}
