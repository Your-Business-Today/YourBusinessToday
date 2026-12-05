import type { SupabaseClient } from '@supabase/supabase-js';
import { takeBackRefusal } from '$lib/data/books/invoiceMoveRules';
import { InvoiceJournalKinds } from '$lib/data/books/journalKinds';
import { formatPoundsAndPence } from '$lib/data/books/money';
import { BooksRefusal, refuseWhen } from './booksRefusal';
import type { MatchedBankLine } from './heldBankLine';
import type { PreparedBankLineUnmatch, UnmatchedBy } from './bankLineUnmatchSteps';
import { findHeldInvoice } from './heldInvoice';
import { findPaymentsPostedBy, type PostedInvoicePayment } from './invoicePayments';
import { journalArgument } from './journalStep';
import { prepareMatchReversal } from './matchReversal';

/**
 * A line matched as payments on several invoices comes off with every payment taken back off its invoice: one journal
 * reverses the posting on the line's day, and each invoice owes its share again, issued once more if it had been settled.
 */
export async function prepareInvoicePaymentsUnmatch(
	supabase: SupabaseClient,
	organisationId: string,
	line: MatchedBankLine,
	unmatchedBy: UnmatchedBy
): Promise<PreparedBankLineUnmatch> {
	const payments = await findPaymentsPostedBy(supabase, organisationId, line.matchedJournalId);
	if (payments.length === 0) throw new BooksRefusal(`No payment on an invoice is posted by journal ${line.matchedJournalId} any more; read_invoice says where each invoice stands.`);
	const takenBack = await Promise.all(payments.map((payment) => describeTakeBack(supabase, organisationId, payment)));
	const reversal = await prepareMatchReversal(supabase, organisationId, line, {
		description: `Payments for ${takenBack.join(' and ')} taken back, matched to the wrong bank line`,
		kind: InvoiceJournalKinds.payment
	});
	return {
		stepName: 'unmatch_books_bank_line_invoice_payments',
		inputs: { reversal_journal: journalArgument(reversal), taken_back_by: unmatchedBy.accountId },
		whatWasUndone: `the payments on ${takenBack.join(' and ')} were taken back by journal ${reversal.id}, dated the line's day; each invoice owes its share again`
	};
}

async function describeTakeBack(supabase: SupabaseClient, organisationId: string, payment: PostedInvoicePayment): Promise<string> {
	const invoice = await findHeldInvoice(supabase, organisationId, payment.invoiceId);
	refuseWhen(takeBackRefusal(invoice));
	return `invoice ${invoice.printedNumber} from ${invoice.customerName} (${formatPoundsAndPence(payment.amount)})`;
}
