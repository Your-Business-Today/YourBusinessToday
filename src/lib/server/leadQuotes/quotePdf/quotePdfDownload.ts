import type { LeadQuote } from '$lib/data/leadQuoteRules';
import { attachmentResponse } from '$lib/server/clientDocuments/attachmentResponse';
import type { QuoteDocument } from '../quoteDocument';
import { drawQuotePdf } from './drawQuotePdf';

const pdfContentType = 'application/pdf';
const unsafeInFilename = /[^A-Za-z0-9 .-]+/g;

/** The quote's PDF as a download, named for the company and the version. */
export async function quotePdfDownloadOf(document: QuoteDocument, quote: LeadQuote): Promise<Response> {
	const pdf = await drawQuotePdf(document, quote);
	const companyInFilename = document.companyName.replace(unsafeInFilename, '').trim();
	return attachmentResponse(pdf, `Quote ${companyInFilename} v${quote.version}.pdf`, pdfContentType);
}
