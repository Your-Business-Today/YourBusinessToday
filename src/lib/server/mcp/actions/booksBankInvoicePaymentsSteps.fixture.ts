import { InvoiceStatuses } from '$lib/data/books/invoiceStatuses';
import { toPence } from '$lib/data/books/money';
import { ledgerTables } from './booksLedgerDatabase.fixture';
import { tieBankLineStep } from './booksBankMatchSteps.fixture';
import { untieBankLineStep } from './booksBankUnmatchSteps.fixture';
import { journalDebitPence, postStepJournal, rowsOf, totalOf } from './booksStepJournal.fixture';

type Row = Record<string, unknown>;

const tradeDebtorsCode = '1100';
const isOnTradeDebtors = (line: Row) => rowsOf('books_ledger_accounts').some((account) => account.id === line.account_id && account.code === tradeDebtorsCode);
const invoiceWithId = (id: unknown) => rowsOf('books_invoices').find((invoice) => invoice.id === id);

function owedPence(invoice: Row): number {
	const issued = rowsOf('books_journal_lines').filter((line) => line.journal_id === invoice.issued_journal_id && isOnTradeDebtors(line));
	const paid = rowsOf('books_invoice_payments').filter((payment) => payment.invoice_id === invoice.id);
	return totalOf(issued, 'debit') - totalOf(paid, 'amount');
}

/** 0318's match step: every invoice issued and owing its share, one journal posted, a payment kept on each, then the tie. */
export function matchAsInvoicePaymentsStep(args: Row): boolean {
	const payments = args.payments as Row[];
	const isEachPayable = payments.every((payment) => {
		const invoice = invoiceWithId(payment.invoice_id);
		return invoice?.status === InvoiceStatuses.issued && toPence(Number(payment.amount)) <= owedPence(invoice);
	});
	if (!isEachPayable) return false;
	const journal = args.payment_journal as Row;
	const settled = payments.filter((payment) => toPence(Number(payment.amount)) === owedPence(invoiceWithId(payment.invoice_id) as Row));
	postStepJournal(args.target_organisation_id, journal);
	const kept = payments.map((payment) => ({ id: `payment-${payment.invoice_id}`, invoice_id: payment.invoice_id, paid_on: args.payment_paid_on, amount: payment.amount, journal_id: journal.id }));
	ledgerTables.books_invoice_payments = [...rowsOf('books_invoice_payments'), ...kept];
	for (const payment of settled) (invoiceWithId(payment.invoice_id) as Row).status = InvoiceStatuses.paid;
	return tieBankLineStep({ ...args, target_journal_id: journal.id, match_kind: 'invoice_payments' });
}

/** 0318's unmatch step: the journal reversed once, every payment it posted taken back, then the line untied. */
export function unmatchInvoicePaymentsStep(args: Row): boolean {
	const payments = rowsOf('books_invoice_payments').filter((payment) => payment.journal_id === args.expected_journal_id);
	const reversal = args.reversal_journal as Row;
	if (payments.length === 0 || reversal.reverses_journal_id !== args.expected_journal_id) return false;
	postStepJournal(args.target_organisation_id, reversal);
	if (journalDebitPence(reversal.id) !== totalOf(payments, 'amount')) throw { message: `Journal ${reversal.id} does not reverse the payments` };
	ledgerTables.books_invoice_payments = rowsOf('books_invoice_payments').filter((held) => !payments.includes(held));
	for (const payment of payments) (invoiceWithId(payment.invoice_id) as Row).status = InvoiceStatuses.issued;
	return untieBankLineStep({ ...args, expected_kind: 'invoice_payments' });
}
