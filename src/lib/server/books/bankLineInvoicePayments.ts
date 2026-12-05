import type { SupabaseClient } from '@supabase/supabase-js';
import { BankLineMatchKinds } from '$lib/data/books/bankLineMatchRules';
import { validateInvoiceShares, type InvoiceShare } from '$lib/data/books/invoicePaymentsMatchRules';
import { paymentRefusal } from '$lib/data/books/invoiceMoveRules';
import { paymentLines } from '$lib/data/books/invoicePostings';
import { InvoiceJournalKinds } from '$lib/data/books/journalKinds';
import { formatPoundsAndPence } from '$lib/data/books/money';
import { SystemAccounts } from '$lib/data/books/systemAccounts';
import { BooksRefusal, refuseWhen } from './booksRefusal';
import type { HeldBankLine } from './heldBankLine';
import type { PreparedBankLineMatch } from './bankLineMatchSteps';
import { findHeldInvoice, type HeldInvoice } from './heldInvoice';
import { journalArgument, prepareStepJournal } from './journalStep';
import { findOrOpenSystemAccount } from './systemAccounts';

type PaidInvoice = { invoice: HeldInvoice; amount: number };

/**
 * Money in that paid several issued invoices at once, such as one remittance for two: one journal on the line's day
 * into the line's account and off trade debtors, and a payment kept on each invoice for its share of the line.
 */
export async function prepareInvoicePaymentsMatch(
	supabase: SupabaseClient,
	organisationId: string,
	line: HeldBankLine,
	details: Record<string, unknown>
): Promise<PreparedBankLineMatch> {
	const shares = validateInvoiceShares(details.payments, line.amount);
	if (typeof shares === 'string') throw new BooksRefusal(shares);
	const paid = await Promise.all(shares.map((share) => findPaidInvoice(supabase, organisationId, share)));
	const numbers = paid.map(({ invoice }) => invoice.printedNumber).join(', ');
	const debtorsAccountId = await findOrOpenSystemAccount(supabase, organisationId, SystemAccounts.tradeDebtors);
	const journal = await prepareStepJournal(supabase, organisationId, {
		journalDate: line.date,
		description: `Payment for invoices ${numbers}`,
		kind: InvoiceJournalKinds.payment,
		lines: paymentLines(line.bankAccountId, debtorsAccountId, line.amount)
	});
	const payments = paid.map(({ invoice, amount }) => ({ invoice_id: invoice.id, amount, invoice_total: invoice.total }));
	return {
		stepName: 'match_books_bank_line_as_invoice_payments',
		inputs: { target_organisation_id: organisationId, payment_paid_on: line.date, payments, payment_journal: journalArgument(journal) },
		journalId: journal.id,
		matchedAs: BankLineMatchKinds.invoicePayments,
		whatItWas: `payments on ${paid.map(describePayment).join(' and ')}`
	};
}

async function findPaidInvoice(supabase: SupabaseClient, organisationId: string, share: InvoiceShare): Promise<PaidInvoice> {
	const invoice = await findHeldInvoice(supabase, organisationId, share.invoiceId);
	refuseWhen(paymentRefusal(invoice, share.amount));
	return { invoice, amount: share.amount };
}

function describePayment({ invoice, amount }: PaidInvoice): string {
	return `invoice ${invoice.printedNumber} from ${invoice.customerName} (${formatPoundsAndPence(amount)})`;
}
