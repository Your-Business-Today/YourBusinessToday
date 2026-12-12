import { PDFDocument } from 'pdf-lib';
import { a4Page, writingWidth } from '$lib/server/books/invoicePdf/invoicePdfLayout';
import { certificateOpeningRows, signerRecordRows } from './certificateRows';
import { InvoicePdfSheet } from '$lib/server/books/invoicePdf/invoicePdfSheet';
import { markdownRows } from '$lib/server/contractPacks/signedCopy/markdownRows';
import { penStyles, rowOf } from '$lib/server/books/invoicePdf/invoicePdfRows';
import type { SigningCertificate } from '$lib/projectDocuments/signing/signingCertificate';
import type { VersionContent } from './versionBytes';

const wholeWidth = { x: a4Page.margin, width: writingWidth };
const pdfType = 'application/pdf';

function drawCertificateOn(sheet: InvoicePdfSheet, certificate: SigningCertificate): void {
	sheet.writeFlowing({ rows: certificateOpeningRows(certificate), ...wholeWidth });
	for (const signer of certificate.signers) {
		sheet.rule();
		sheet.writeFlowing({ rows: signerRecordRows(signer), ...wholeWidth });
	}
}

async function openSheet(certificate: SigningCertificate): Promise<InvoicePdfSheet> {
	const title = `${certificate.documentTitle}, version ${certificate.versionNumber}`;
	return InvoicePdfSheet.open(`${title}, signed`, certificate.ownerName, rowOf(`${title}, signed`, penStyles.muted));
}

/** A written version drawn whole, then the signing certificate after it. */
async function drawWrittenCopy(markdown: string, certificate: SigningCertificate): Promise<Uint8Array> {
	const sheet = await openSheet(certificate);
	sheet.writeFlowing({ rows: markdownRows(markdown), ...wholeWidth });
	sheet.space();
	sheet.rule();
	drawCertificateOn(sheet, certificate);
	return sheet.save();
}

async function drawCertificateAlone(certificate: SigningCertificate): Promise<Uint8Array> {
	const sheet = await openSheet(certificate);
	drawCertificateOn(sheet, certificate);
	return sheet.save();
}

async function loadedPdf(bytes: Uint8Array): Promise<PDFDocument | null> {
	try {
		return await PDFDocument.load(bytes);
	} catch {
		return null;
	}
}

/**
 * The signed copy of a version: a written one drawn with its certificate, an uploaded PDF with the certificate's pages
 * put after its own, and any other file as the certificate alone, which names the kept version by its fingerprint.
 */
export async function drawSignedCopy(content: VersionContent, certificate: SigningCertificate): Promise<Uint8Array> {
	if (content.markdown !== null) return drawWrittenCopy(content.markdown, certificate);
	const certificateBytes = await drawCertificateAlone(certificate);
	const original = content.mimeType === pdfType ? await loadedPdf(content.bytes) : null;
	if (original === null) return certificateBytes;
	const certificatePdf = await PDFDocument.load(certificateBytes);
	const pages = await original.copyPages(certificatePdf, certificatePdf.getPageIndices());
	pages.forEach((page) => original.addPage(page));
	return original.save();
}
