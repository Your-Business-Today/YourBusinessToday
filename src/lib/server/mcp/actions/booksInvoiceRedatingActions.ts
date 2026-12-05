import { formatBritishDate } from '$lib/data/britishDate';
import { redateInvoice } from '$lib/server/books/redateInvoice';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, textField } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { invoiceIdField } from './booksInvoiceFields';
import { readInvoiceInFull } from './booksInvoiceReading';
import type { McpAction } from '../actionTypes';

const redateOnlyWhenThePersonSaysSo =
	'Change the date of an invoice only when the person says to, with the day they gave. Only an issued invoice that has ' +
	'never been emailed and has no payment recorded is given a new date: its sale is reversed on its old day and posted ' +
	'again on the new one, it falls due the same number of days later, and it keeps its number. Neither its date nor the ' +
	'new one may fall in a month the books are closed to. An invoice already emailed keeps its date: tell the person it is ' +
	'voided with void_invoice and raised again on the right date. read_invoice shows each change of date; none prints on the invoice.';

const newIssueDateField = textField('The day the person said the invoice is dated, written as 2026-11-30');

export const booksInvoiceRedatingActions: McpAction[] = [
	moduleAction('books', {
		name: 'redate_invoice',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "change the date of one of an organisation's issued invoices never emailed, moving its sale in the ledger",
		guidance: redateOnlyWhenThePersonSaysSo,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, invoiceId: invoiceIdField, newIssueDate: newIssueDateField }, [
			'organisationId',
			'invoiceId',
			'newIssueDate'
		]),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.posting, async () => {
				const { invoice, newDates } = await redateInvoice(caller.supabase, organisation.id, input, caller.accountId);
				const dated = `now dated ${formatBritishDate(newDates.issueDate)} and due ${formatBritishDate(newDates.dueDate)}`;
				const moved = `its sale on ${formatBritishDate(invoice.issueDate)} is reversed and posted again on the new day`;
				const reading = await readInvoiceInFull(caller.supabase, organisation.id, invoice.id);
				return `Invoice ${invoice.printedNumber} is ${dated} in ${organisation.name}'s books; ${moved}.\n${reading}`;
			})
	})
];
