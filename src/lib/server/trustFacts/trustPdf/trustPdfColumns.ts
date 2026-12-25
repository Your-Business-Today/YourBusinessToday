import type { PDFDocument, PDFPage } from 'pdf-lib';
import type { PdfPen, TextRow } from '$lib/server/books/invoicePdf/pdfPen';
import { letterheadHeight, trustPdfColumnWidth, trustPdfPage } from './trustPdfLayout';
import { drawLetterheadOn } from './trustPdfLetterhead';

const columnsAcross = 2;

/**
 * The PDF on YBT's headed paper, written down one column and then the next, a line at a time. When both columns of a page are full the
 * writing runs on to a new page, so nothing is ever cut off, even when the page outgrows one sheet.
 */
export class TrustPdfColumns {
	private page: PDFPage;
	private columnNumber = 0;
	private cursor: number;

	constructor(
		private readonly pdf: PDFDocument,
		private readonly pen: PdfPen
	) {
		this.page = pdf.addPage([trustPdfPage.width, trustPdfPage.height]);
		drawLetterheadOn(this.page, pen);
		this.cursor = this.columnTop();
	}

	write(row: TextRow): void {
		for (const line of this.pen.linesOf(row, trustPdfColumnWidth)) this.writeLine(line, row);
	}

	/** Moves to the next column first when the heading would stand alone at the foot of this one. */
	keepTogether(heading: TextRow, firstLine: TextRow): void {
		const height = this.pen.lineHeightOf(heading.style) + this.pen.lineHeightOf(firstLine.style);
		if (this.cursor - height < trustPdfPage.margin) this.nextColumn();
	}

	space(points: number): void {
		if (this.cursor === this.columnTop()) return;
		this.cursor -= points;
	}

	private writeLine(line: string, row: TextRow): void {
		const height = this.pen.lineHeightOf(row.style);
		if (this.cursor - height < trustPdfPage.margin) this.nextColumn();
		const { size } = row.style;
		const x = trustPdfPage.margin + this.columnNumber * (trustPdfColumnWidth + trustPdfPage.gutter);
		const shape = { x, y: this.cursor - size, size, font: this.pen.fontOf(row.style), color: this.pen.inkOf(row.style) };
		this.page.drawText(line, shape);
		this.cursor -= height;
	}

	private nextColumn(): void {
		this.columnNumber += 1;
		if (this.columnNumber === columnsAcross) this.nextSheet();
		this.cursor = this.columnTop();
	}

	private nextSheet(): void {
		this.page = this.pdf.addPage([trustPdfPage.width, trustPdfPage.height]);
		this.columnNumber = 0;
	}

	private columnTop(): number {
		const top = trustPdfPage.height - trustPdfPage.margin;
		const isFirstSheet = this.pdf.getPageCount() === 1;
		return isFirstSheet ? top - letterheadHeight : top;
	}
}
