import { rgb, type PDFPage } from 'pdf-lib';
import { companyDetails } from '$lib/data/companyDetails';
import { inks } from '$lib/server/books/invoicePdf/invoicePdfLayout';
import type { PdfPen, PenStyle } from '$lib/server/books/invoicePdf/pdfPen';
import { letterheadHeight, trustPdfPage } from './trustPdfLayout';
import { ybtMark } from './ybtMark';

const markSize = 26;
const spaceBesideMark = 8;
const ruleThickness = 0.75;
const spaceBelowRule = 8;

const markInks = { band: rgb(0.063, 0.161, 0.29), letters: rgb(1, 1, 1), fullStop: rgb(1, 0.42, 0.369) };

const nameStyle: PenStyle = { size: 13, isBold: true };
const detailStyle: PenStyle = { size: 6.5, ink: inks.muted };

const companyLines = [
	`${companyDetails.legalName}, registered in ${companyDetails.registeredIn}, number ${companyDetails.registrationNumber}`,
	companyDetails.registeredAddress,
	`${companyDetails.websiteHost}   ${companyDetails.consultingEmail}`
];

/** YBT's headed paper across the top of the first sheet: the mark, the name and the company's details, over a rule. */
export function drawLetterheadOn(page: PDFPage, pen: PdfPen): void {
	const top = trustPdfPage.height - trustPdfPage.margin;
	drawMark(page, top);
	drawName(page, pen, top);
	drawCompanyLines(page, pen, top);
	const y = top - letterheadHeight + spaceBelowRule;
	const end = { x: trustPdfPage.width - trustPdfPage.margin, y };
	page.drawLine({ start: { x: trustPdfPage.margin, y }, end, thickness: ruleThickness, color: inks.rule });
}

function drawMark(page: PDFPage, top: number): void {
	const x = trustPdfPage.margin;
	page.drawRectangle({ x, y: top - markSize, width: markSize, height: markSize, color: markInks.band });
	const placed = { x, y: top, scale: markSize / ybtMark.side };
	for (const letter of ybtMark.letters) page.drawSvgPath(letter, { ...placed, color: markInks.letters });
	page.drawSvgPath(ybtMark.fullStop, { ...placed, color: markInks.fullStop });
}

function drawName(page: PDFPage, pen: PdfPen, top: number): void {
	const x = trustPdfPage.margin + markSize + spaceBesideMark;
	const y = top - (markSize + nameStyle.size) / 2 + 2;
	page.drawText(companyDetails.tradingName, { x, y, size: nameStyle.size, font: pen.fontOf(nameStyle), color: pen.inkOf(nameStyle) });
}

function drawCompanyLines(page: PDFPage, pen: PdfPen, top: number): void {
	const right = trustPdfPage.width - trustPdfPage.margin;
	companyLines.forEach((line, index) => {
		const x = right - pen.widthOf(line, detailStyle);
		const y = top - detailStyle.size - index * pen.lineHeightOf(detailStyle);
		page.drawText(line, { x, y, size: detailStyle.size, font: pen.fontOf(detailStyle), color: pen.inkOf(detailStyle) });
	});
}
