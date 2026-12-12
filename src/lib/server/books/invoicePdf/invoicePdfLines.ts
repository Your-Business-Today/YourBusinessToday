import type { DocumentLine, InvoiceDocument } from '$lib/data/books/invoiceDocument';
import { a4Page, tableRowSpace, writingWidth } from './invoicePdfLayout';
import { figureColumnsOf, type FigureColumn } from './invoicePdfLineColumns';
import type { InvoicePdfSheet } from './invoicePdfSheet';
import { penStyles, rowOf } from './invoicePdfRows';
import type { PenStyle } from './pdfPen';
import type { TextColumn } from './textColumn';

/** The lines table's columns across the page: the description first, taking what the figures leave. */
type TableLayout = { figures: FigureColumn[]; descriptionWidth: number };

/** The invoice's lines; a line that will not fit starts a new page, which repeats the column headings. */
export function writeLinesTable(sheet: InvoicePdfSheet, document: InvoiceDocument): void {
	const layout = tableLayoutOf(document.lines);
	writeHeadings(sheet, layout);
	for (const line of document.lines) {
		const cells = [line.description, ...layout.figures.map((figure) => figure.figureOf(line))];
		writeLine(sheet, layout, cellColumnsOf(layout, cells, penStyles.body));
	}
	sheet.rule();
}

function tableLayoutOf(lines: DocumentLine[]): TableLayout {
	const figures = figureColumnsOf(lines);
	const figuresWidth = figures.reduce((width, figure) => width + figure.width, 0);
	return { figures, descriptionWidth: writingWidth - figuresWidth };
}

function writeHeadings(sheet: InvoicePdfSheet, layout: TableLayout): void {
	const headings = ['Description', ...layout.figures.map((figure) => figure.heading)];
	sheet.writeColumns(cellColumnsOf(layout, headings, penStyles.heading));
	sheet.rule();
}

function writeLine(sheet: InvoicePdfSheet, layout: TableLayout, columns: TextColumn[]): void {
	const hasTurnedPage = sheet.makeRoomFor(sheet.heightOf(columns) + tableRowSpace);
	if (hasTurnedPage) writeHeadings(sheet, layout);
	sheet.writeColumns(columns);
	sheet.space(tableRowSpace);
}

function cellColumnsOf(layout: TableLayout, cells: string[], style: PenStyle): TextColumn[] {
	const [description, ...figureCells] = cells;
	const { figures, descriptionWidth } = layout;
	const columns: TextColumn[] = [{ rows: [rowOf(description, style)], x: a4Page.margin, width: descriptionWidth }];
	let x = a4Page.margin + descriptionWidth;
	figures.forEach((figure, index) => {
		columns.push({ rows: [rowOf(figureCells[index], style)], x, width: figure.width, isRightAligned: true });
		x += figure.width;
	});
	return columns;
}
