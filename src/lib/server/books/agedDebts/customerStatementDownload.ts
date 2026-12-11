import { customerStatementFilenameOf, type CustomerStatement } from '$lib/data/books/agedDebts/customerStatement';
import { attachmentResponse } from '$lib/server/clientDocuments/attachmentResponse';
import { drawCustomerStatementPdf } from './drawCustomerStatementPdf';

const pdfContentType = 'application/pdf';

/** The customer's statement of account as a PDF download, named for the customer and the day. */
export async function customerStatementDownloadOf(statement: CustomerStatement): Promise<Response> {
	const pdf = await drawCustomerStatementPdf(statement);
	return attachmentResponse(pdf, customerStatementFilenameOf(statement), pdfContentType);
}
