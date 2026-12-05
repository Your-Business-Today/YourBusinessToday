import { fail } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { formatBritishDate } from '$lib/data/britishDate';
import type { InvoiceRedating } from '$lib/data/books/invoiceDateChange';
import { redateStandingRefusal } from '$lib/data/books/invoiceRedateRules';
import { monthOfDay, monthStart, shiftMonth } from '$lib/data/books/monthKey';
import { BooksRefusal } from './booksRefusal';
import { findLatestClose } from './booksClosing';
import { UnsettledBooksStep } from './booksStep';
import { findInvoiceDateChanges } from './invoiceDateChanges';
import { findRedatableInvoice } from './redatableInvoice';
import { redateInvoice } from './redateInvoice';

const httpBadRequest = 400;
const monthAfter = 1;
const anyDay = '';

/** Whether the invoice may be given a new date, the first day after the month the books are closed to, and its history. */
export async function readInvoiceRedating(supabase: SupabaseClient, organisationId: string, invoiceId: string): Promise<InvoiceRedating> {
	const [invoice, latest, dateChanges] = await Promise.all([
		findRedatableInvoice(supabase, organisationId, invoiceId),
		findLatestClose(supabase, organisationId),
		findInvoiceDateChanges(supabase, organisationId, invoiceId)
	]);
	const earliestNewDate = latest === null ? anyDay : monthStart(shiftMonth(monthOfDay(latest.closed_to_month), monthAfter));
	return { canChangeDate: redateStandingRefusal(invoice) === null, earliestNewDate, dateChanges };
}

/** The invoice page's Change date: the day from the form, kept in the person's name, or the refusal shown beside the form. */
export async function redateInvoiceFromForm(supabase: SupabaseClient, organisationId: string, invoiceId: string, form: FormData, changedByAccountId: string) {
	const fields = { invoiceId, newIssueDate: form.get('newIssueDate') };
	try {
		const { invoice, newDates } = await redateInvoice(supabase, organisationId, fields, changedByAccountId);
		const dated = `dated ${formatBritishDate(newDates.issueDate)} and due ${formatBritishDate(newDates.dueDate)}`;
		return { redateMessage: `Invoice ${invoice.printedNumber} is now ${dated}.` };
	} catch (failure) {
		const isForThePerson = failure instanceof BooksRefusal || failure instanceof UnsettledBooksStep;
		if (isForThePerson) return fail(httpBadRequest, { message: failure.message });
		throw failure;
	}
}
