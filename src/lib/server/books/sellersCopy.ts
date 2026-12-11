import type { DocumentParty } from '$lib/data/books/invoiceDocument';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

/** Replies and a copy go to the seller's company email in the books, when they keep one. */
export function sellersCopyOf(seller: DocumentParty): Pick<TransactionalEmail, 'replyTo' | 'bcc'> {
	if (seller.email === '') return {};
	return { replyTo: seller.email, bcc: seller.email };
}
