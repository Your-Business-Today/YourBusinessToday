import { customerStatementFilenameOf, type CustomerStatement } from '$lib/data/books/agedDebts/customerStatement';
import type { EmailAttachment } from '$lib/server/email/sendTransactionalEmail';
import { drawCustomerStatementPdf } from './drawCustomerStatementPdf';

/** The customer's statement of account as an email carries it, named for the customer and the day. */
export async function customerStatementAttachmentOf(statement: CustomerStatement): Promise<EmailAttachment> {
	const pdf = await drawCustomerStatementPdf(statement);
	return { filename: customerStatementFilenameOf(statement), content: Buffer.from(pdf).toString('base64') };
}
