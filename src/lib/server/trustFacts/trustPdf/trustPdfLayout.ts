import { inks } from '$lib/server/books/invoicePdf/invoicePdfLayout';
import type { PenStyle } from '$lib/server/books/invoicePdf/pdfPen';

/** An A4 page in PDF points, written in two columns so the whole page fits on one sheet. */
export const trustPdfPage = { width: 595.28, height: 841.89, margin: 24, gutter: 14 };

/** What the headed paper takes from the top of the first sheet, the space below its rule included. */
export const letterheadHeight = 38;

export const trustPdfColumnWidth = (trustPdfPage.width - 2 * trustPdfPage.margin - trustPdfPage.gutter) / 2;

/** The space above each section's heading, so the sections read apart. */
export const sectionSpace = 3;

export const trustPdfStyles = {
	title: { size: 13, isBold: true },
	standing: { size: 6, ink: inks.muted },
	heading: { size: 7, isBold: true },
	body: { size: 6 },
	link: { size: 6, ink: inks.muted }
} satisfies Record<string, PenStyle>;
