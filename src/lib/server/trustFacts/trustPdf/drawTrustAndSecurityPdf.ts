import { PDFDocument, StandardFonts } from 'pdf-lib';
import type { LegalDocument, LegalSection } from '$lib/data/legalDocument';
import { PdfPen, type TextRow } from '$lib/server/books/invoicePdf/pdfPen';
import { TrustPdfColumns } from './trustPdfColumns';
import { sectionSpace, trustPdfStyles } from './trustPdfLayout';

const author = 'Your Business Today';
const listMark = '•';
const pageAddress = 'yourbusiness.today/security';

/** The section that offers this PDF, which the PDF itself leaves out. */
export const questionnaireSectionHeading = 'For security questionnaires';

/**
 * The trust and security page drawn as a PDF for security questionnaires, from the same document the page shows, so
 * the two never disagree: every section, its lists and its evidence, in two columns on one A4 sheet.
 */
export async function drawTrustAndSecurityPdf(page: LegalDocument, readOn: string): Promise<Uint8Array> {
	const pdf = await PDFDocument.create();
	pdf.setTitle(page.title);
	pdf.setAuthor(author);
	const regular = await pdf.embedFont(StandardFonts.Helvetica);
	const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
	const columns = new TrustPdfColumns(pdf, new PdfPen({ regular, bold }));
	openingRowsOf(page, readOn).forEach((row) => columns.write(row));
	for (const section of page.sections.filter(isPrinted)) {
		const [heading, ...body] = sectionRowsOf(section);
		columns.space(sectionSpace);
		columns.keepTogether(heading, body[0] ?? heading);
		[heading, ...body].forEach((row) => columns.write(row));
	}
	return pdf.save();
}

function isPrinted(section: LegalSection): boolean {
	return section.heading !== questionnaireSectionHeading;
}

function openingRowsOf(page: LegalDocument, readOn: string): TextRow[] {
	const standing = `Last updated ${page.lastUpdatedOn}; printed ${readOn} from ${pageAddress}.`;
	return [
		{ text: `${author}: ${page.title}`, style: trustPdfStyles.title },
		{ text: standing, style: trustPdfStyles.standing }
	];
}

function sectionRowsOf(section: LegalSection): TextRow[] {
	const heading = { text: section.heading, style: trustPdfStyles.heading };
	const paragraphs = section.paragraphs.map((text) => ({ text, style: trustPdfStyles.body }));
	const listItems = (section.listItems ?? []).map((item) => ({ text: `${listMark} ${item}`, style: trustPdfStyles.body }));
	const links = (section.links ?? []).map((link) => ({ text: `${link.label}: ${link.href}`, style: trustPdfStyles.link }));
	return [heading, ...paragraphs, ...listItems, ...links];
}
