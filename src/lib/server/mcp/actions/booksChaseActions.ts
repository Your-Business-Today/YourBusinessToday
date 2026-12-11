import { describeChaseRegister, describeCustomerChases } from '$lib/data/books/chases/describeChases';
import { chaseFields } from '$lib/server/books/chases/chaseFields';
import { holdInvoiceOffChase, releaseChaseHold } from '$lib/server/books/chases/holdOffChase';
import { readChaseRegister, readCustomerChases } from '$lib/server/books/chases/readChases';
import { recordChase } from '$lib/server/books/chases/recordChase';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';

const { customerId, chasedOn, method, note, promisedAmount, promisedOn, nextChaseOn, invoiceIds, invoiceId, reason } = chaseFields;
const organisationId = booksOrganisationField;

const recordAsTold =
	'Record the chase as the person tells it, after a call, an email or a letter has gone: read the invoices, the promise and the day to chase again back to them first.';

export const booksChaseActions: McpAction[] = [
	moduleAction('books', {
		name: 'list_invoice_chases',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read an organisation's chase register: the customers due to chase today, then every chase of every customer, latest first",
		guidance: 'Give the person who is due to chase first, then the latest chases as the answer names them.',
		inputSchema: objectSchema({ organisationId }, ['organisationId']),
		run: async (caller, _input, organisation) => {
			const { due, chases } = await readChaseRegister(caller.supabase, organisation.id);
			return describeChaseRegister(organisation.name, due, chases);
		}
	}),
	moduleAction('books', {
		name: 'read_customer_chases',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read one customer's unpaid invoices with when each was last chased, the day to chase again and any hold, and every chase of them",
		guidance: 'Give the person the invoices due to chase and those held, then the chases.',
		inputSchema: objectSchema({ organisationId, customerId }, ['organisationId', 'customerId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const { debts, standings, chases } = await readCustomerChases(caller.supabase, organisation.id, input.customerId);
				return describeCustomerChases(debts.customerName, standings, chases);
			})
	}),
	moduleAction('books', {
		name: 'record_invoice_chase',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: 'keep a chase of a customer on the register against the unpaid invoices it covers: when, how, what was said and promised, and the day to chase again',
		guidance: recordAsTold,
		inputSchema: objectSchema({ organisationId, customerId, chasedOn, method, note, promisedAmount, promisedOn, nextChaseOn, invoiceIds }, ['organisationId', 'customerId', 'chasedOn', 'method', 'invoiceIds']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const { customerName } = await recordChase(caller.supabase, { organisationId: organisation.id, fields: input, accountId: caller.accountId });
				return `Kept the chase of ${customerName} on the register.`;
			})
	}),
	moduleAction('books', {
		name: 'hold_invoice_off_chase',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: 'hold an unpaid invoice off chase with the reason, such as a dispute, so it is not due to chase until the hold is released',
		guidance: 'Hold only as the person says, with their reason in their words.',
		inputSchema: objectSchema({ organisationId, invoiceId, reason }, ['organisationId', 'invoiceId', 'reason']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				await holdInvoiceOffChase(caller.supabase, { organisationId: organisation.id, invoiceId: input.invoiceId, reason: input.reason, accountId: caller.accountId });
				return 'Held the invoice off chase.';
			})
	}),
	moduleAction('books', {
		name: 'release_invoice_chase_hold',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: 'end the hold on an invoice so it is chased again; the hold stays on the record',
		guidance: 'Release only as the person says.',
		inputSchema: objectSchema({ organisationId, invoiceId }, ['organisationId', 'invoiceId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.changing, async () => {
				await releaseChaseHold(caller.supabase, { organisationId: organisation.id, invoiceId: input.invoiceId, accountId: caller.accountId });
				return 'Released the hold: the invoice is chased again.';
			})
	})
];
