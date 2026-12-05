import type { SupabaseClient } from '@supabase/supabase-js';
import { formatBritishDate } from '$lib/data/britishDate';
import { redatedDates, redateRefusal, type InvoiceNewDates } from '$lib/data/books/invoiceRedateRules';
import { reversedLines } from '$lib/data/books/invoicePostings';
import { InvoiceJournalKinds } from '$lib/data/books/journalKinds';
import { monthOfDay } from '$lib/data/books/monthKey';
import { BooksRefusal, refuseWhen } from './booksRefusal';
import { findLatestClose } from './booksClosing';
import { runBooksStep } from './booksStep';
import { invoiceMoveWords, invoiceTarget } from './invoiceSteps';
import { findIssuedJournalId } from './issuedJournal';
import { findJournalLines } from './journalLines';
import { isJournalPosted, journalArgument, prepareStepJournal, type StepJournal } from './journalStep';
import { findRedatableInvoice, type RedatableInvoice } from './redatableInvoice';
import { findChangerName } from './invoiceDateChanger';

/** The invoice as it was before its new date, and the dates it now carries. */
export type RedatedInvoice = { invoice: RedatableInvoice; newDates: InvoiceNewDates };

/** The two journals a new date posts: the old sale reversed on its own day, and the same sale on the new day. */
type RedateJournals = { reversal: StepJournal; reissue: StepJournal; issuedJournalId: string };

const redateStep = 'redate_books_invoice';

/**
 * Gives one of the organisation's issued invoices a new date, in one step of the database: its sale is reversed on the
 * day it was posted and posted again on the new day, the due date moves by the same number of days, the invoice keeps
 * its number, and its history keeps the change under the person who made it. Only an invoice never emailed, with no
 * payment recorded, whose date and new date both fall after the month the books are closed to, is given one.
 */
export async function redateInvoice(supabase: SupabaseClient, organisationId: string, fields: Record<string, unknown>, changedByAccountId: string): Promise<RedatedInvoice> {
	const invoice = await findRedatableInvoice(supabase, organisationId, fields.invoiceId);
	const latest = await findLatestClose(supabase, organisationId);
	const closedTo = latest === null ? null : monthOfDay(latest.closed_to_month);
	refuseWhen(redateRefusal(invoice, fields.newIssueDate, closedTo));
	const newDates = redatedDates(invoice, fields.newIssueDate as string);
	const [journals, changedByName] = await Promise.all([
		prepareRedateJournals(supabase, organisationId, invoice, newDates),
		findChangerName(supabase, changedByAccountId)
	]);
	const { reissue } = journals;
	const isRedated = await runBooksStep(supabase, {
		name: redateStep,
		inputs: { ...redateInputs(organisationId, invoice, newDates, journals), changed_by_account_id: changedByAccountId, changed_by_name: changedByName },
		hasHappened: () => isJournalPosted(supabase, organisationId, reissue.id),
		...invoiceMoveWords(invoice.printedNumber, `dated ${formatBritishDate(newDates.issueDate)}`)
	});
	if (isRedated) return { invoice, newDates };
	const stopped = `Invoice ${invoice.printedNumber} stopped being the issued invoice that was read, unpaid and never emailed, or its month was closed, while its date was being changed`;
	throw new BooksRefusal(`${stopped}; read_invoice says where it stands.`);
}

async function prepareRedateJournals(supabase: SupabaseClient, organisationId: string, invoice: RedatableInvoice, newDates: InvoiceNewDates): Promise<RedateJournals> {
	const issuedJournalId = await findIssuedJournalId(supabase, organisationId, invoice.id);
	if (issuedJournalId === null) throw new BooksRefusal(`Invoice ${invoice.printedNumber} has posted no sale to move; read_invoice says where it stands.`);
	const saleLines = await findJournalLines(supabase, organisationId, issuedJournalId);
	const sale = `Invoice ${invoice.printedNumber} to ${invoice.customerName}`;
	const [reversal, reissue] = await Promise.all([
		prepareStepJournal(supabase, organisationId, {
			journalDate: invoice.issueDate,
			description: `${sale}, re-dated ${formatBritishDate(newDates.issueDate)}: its sale on this day reversed`,
			kind: InvoiceJournalKinds.issue,
			reversesJournalId: issuedJournalId,
			lines: reversedLines(saleLines)
		}),
		prepareStepJournal(supabase, organisationId, { journalDate: newDates.issueDate, description: sale, kind: InvoiceJournalKinds.issue, lines: saleLines })
	]);
	return { reversal, reissue, issuedJournalId };
}

function redateInputs(organisationId: string, invoice: RedatableInvoice, newDates: InvoiceNewDates, journals: RedateJournals) {
	return {
		...invoiceTarget(organisationId, invoice.id),
		expected_issue_date: invoice.issueDate,
		expected_issued_journal_id: journals.issuedJournalId,
		new_issue_date: newDates.issueDate,
		new_due_date: newDates.dueDate,
		reversal_journal: journalArgument(journals.reversal),
		reissue_journal: journalArgument(journals.reissue)
	};
}
