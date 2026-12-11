import { describeAgedDebts, describeCustomerDebts } from '$lib/data/books/agedDebts/describeAgedDebts';
import { customerStatementAddressOf } from '$lib/data/books/page/agedDebtPaths';
import { readAgedDebts } from '$lib/server/books/agedDebts/readAgedDebts';
import { readCustomerStatement } from '$lib/server/books/agedDebts/readCustomerStatement';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { customerIdField } from './booksCustomerFields';
import { booksChaseActions } from './booksChaseActions';
import { booksChaserActions } from './booksChaserActions';

export const booksAgedDebtActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_aged_debts',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'list what each customer owes an organisation by age band: not yet due, 1 to 30 days, 31 to 60, 61 to 90 and over 90, with totals',
		guidance: 'Give the person the totals, then each customer as the answer names them, the most owed first.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) => describeAgedDebts(organisation.name, await readAgedDebts(caller.supabase, organisation.id))
	}),
	moduleAction('books', {
		name: 'read_customer_statement',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read one customer's statement of account: every unpaid invoice by age, and the address its PDF downloads from in the seller's name",
		guidance: 'Give the person the invoices and the totals, and the PDF address to download or send.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField, customerId: customerIdField }, ['organisationId', 'customerId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const statement = await readCustomerStatement(caller.supabase, organisation.id, input.customerId);
				const { debts } = statement;
				return describeCustomerDebts(debts, customerStatementAddressOf(organisation.id, debts.customerId));
			})
	}),
	...booksChaseActions,
	...booksChaserActions
];
