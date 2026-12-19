import type { SupabaseClient } from '@supabase/supabase-js';
import type { InvoiceDocument } from '$lib/data/books/invoiceDocument';
import { noRecipientRefusal, recipientOf, sendingStatusRefusal, sendToRefusal } from '$lib/data/books/invoiceSendingRules';
import { validateRecordId } from '$lib/data/isUuid';
import type { EmailDelivery } from '$lib/data/emailDelivery';
import { portalAddress } from '$lib/portal/portalAddress';
import { portalBilledInvoicePath } from '$lib/portal/portalPaths';
import { accountsSenderFor } from '$lib/server/email/accountsSender';
import { invoiceEmailSubject, renderInvoiceEmail } from '$lib/server/email/invoiceEmail';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { companySendingKinds } from '$lib/data/companyMail/companySending';
import { companySendingRefusal, sendFromCompanyAddress } from '$lib/server/companyMail/sending/sendFromCompanyAddress';
import { BooksRefusal, refuseWhen } from './booksRefusal';
import { findCustomer } from './customers';
import { findInvoiceDocument } from './invoiceDocument';
import { findInvoiceHeader } from './invoices';
import { invoicePdfAttachmentOf } from './invoicePdf/invoicePdfAttachment';
import { keepInvoiceSending } from './invoiceSendings';
import { sellersCopyOf } from './sellersCopy';

/** Which invoice to email, where to, and who asked: a person's account, or none for a run that sends by itself. */
export type InvoiceSendingRequest = { organisationId: string; invoiceId: unknown; to: unknown; sentByAccountId: string | null };

/** What became of the email: the invoice as printed, where it went, the copy kept, and whether it went. */
export type InvoiceSendingOutcome = { invoiceId: string; printedNumber: string; sentTo: string; copiedTo: string | null; delivery: EmailDelivery };

/**
 * Emails an issued or paid invoice to its customer, or to the address given, from the company's own address, else the
 * accounts mailbox in the seller's name, with the invoice attached as a PDF and a copy to the books' company email, and
 * keeps the sending whatever became of the email. Replies go to the company's own address, else the books' email.
 */
export async function sendInvoice(supabase: SupabaseClient, request: InvoiceSendingRequest): Promise<InvoiceSendingOutcome> {
	const invoiceId = String(request.invoiceId ?? '');
	refuseWhen(validateRecordId('invoice', invoiceId));
	refuseWhen(sendToRefusal(request.to));
	const document = await findInvoiceDocument(supabase, request.organisationId, invoiceId);
	if (document === null) throw new BooksRefusal(`No invoice ${invoiceId} is in this organisation's books; list_invoices lists them.`);
	refuseWhen(sendingStatusRefusal(document.printedNumber, document.status));
	const sentTo = recipientOf(request.to, document.customer);
	refuseWhen(noRecipientRefusal(document.printedNumber, document.customer, sentTo));
	refuseWhen(await companySendingRefusal(supabase, request.organisationId));
	const email = await invoiceEmailOf(supabase, request.organisationId, document, sentTo);
	const { seller } = document;
	const companyEmail = { organisationId: request.organisationId, senderName: seller.name, kind: companySendingKinds.invoice, email };
	const delivery = await sendFromCompanyAddress(supabase, companyEmail);
	await keepInvoiceSending(supabase, { organisationId: request.organisationId, invoiceId, sentTo, delivery, sentByAccountId: request.sentByAccountId });
	return { invoiceId, printedNumber: document.printedNumber, sentTo, copiedTo: email.bcc ?? null, delivery };
}

async function invoiceEmailOf(supabase: SupabaseClient, organisationId: string, document: InvoiceDocument, sentTo: string): Promise<TransactionalEmail> {
	const portalUrl = await portalUrlOf(supabase, organisationId, document.invoiceId);
	const attachments = [await invoicePdfAttachmentOf(document)];
	const email = { from: accountsSenderFor(document.seller), to: sentTo, subject: invoiceEmailSubject(document), html: renderInvoiceEmail({ document, portalUrl }), attachments };
	return { ...email, ...sellersCopyOf(document.seller) };
}

/** The invoice in the portal's Billing, when its customer is a client on the register; only Your Business Today's own books link one. */
async function portalUrlOf(supabase: SupabaseClient, organisationId: string, invoiceId: string): Promise<string | null> {
	const header = await findInvoiceHeader(supabase, organisationId, invoiceId);
	if (header === null) return null;
	const customer = await findCustomer(supabase, organisationId, header.customerId);
	const clientId = customer?.clientId ?? null;
	if (clientId === null) return null;
	return `${portalAddress.origin}${portalBilledInvoicePath(invoiceId)}`;
}
