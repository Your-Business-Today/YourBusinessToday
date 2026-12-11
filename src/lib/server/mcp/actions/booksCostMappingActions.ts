import { describeCostMapping, describeCostsToMap } from '$lib/data/books/costMapping/describeCostMapping';
import { describeInvoiceCosts } from '$lib/data/books/costMapping/invoiceCosts';
import { validateRecordId } from '$lib/data/isUuid';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { costMappingFields } from '$lib/server/books/costMapping/costMappingFields';
import { mapCost } from '$lib/server/books/costMapping/mapCost';
import { readCostMapping, readCostsToMap } from '$lib/server/books/costMapping/readCostMappings';
import { readInvoiceCosts } from '$lib/server/books/costMapping/readInvoiceCosts';
import { findInvoiceDocument } from '$lib/server/books/invoiceDocument';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { invoiceIdField } from './booksInvoiceFields';
import { booksMarginActions } from './booksMarginActions';

const organisationId = booksOrganisationField;
const { expenseId, allocations } = costMappingFields;

export const booksCostMappingActions: McpAction[] = [
	moduleAction('books', {
		name: 'list_costs_to_map',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list an organisation's costs not yet fully mapped to the invoices they earned, oldest first, with how much of each is mapped",
		guidance: 'Offer to map each to the invoice it earned with map_cost; a cost shared by several jobs is apportioned across their invoices.',
		inputSchema: objectSchema({ organisationId }, ['organisationId']),
		run: async (caller, _input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => describeCostsToMap(organisation.name, await readCostsToMap(caller.supabase, organisation.id)))
	}),
	moduleAction('books', {
		name: 'read_cost_mapping',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'read one cost and every invoice it is mapped to, with the share each carries and what is not yet mapped',
		guidance: 'Name each invoice by its number and customer.',
		inputSchema: objectSchema({ organisationId, expenseId }, ['organisationId', 'expenseId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => describeCostMapping((await readCostMapping(caller.supabase, organisation.id, input.expenseId)).mapping))
	}),
	moduleAction('books', {
		name: 'map_cost',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "map a cost to the invoice it earned, or apportion it across several, each invoice carrying a share; the shares replace what was mapped before and come to at most the cost's amount",
		guidance: 'Map it as the person says. Read the cost with read_cost_mapping first when it is already mapped, since the shares given replace the old ones.',
		inputSchema: objectSchema({ organisationId, expenseId, allocations }, ['organisationId', 'expenseId', 'allocations']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const mapping = await mapCost(caller.supabase, { organisationId: organisation.id, expenseId: input.expenseId, allocations: input.allocations, accountId: caller.accountId });
				return `Mapped. ${describeCostMapping(mapping)}`;
			})
	}),
	moduleAction('books', {
		name: 'list_invoice_costs',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'list the costs mapped to one invoice, with the share of each it carries and what they come to',
		guidance: 'Give the total first.',
		inputSchema: objectSchema({ organisationId, invoiceId: invoiceIdField }, ['organisationId', 'invoiceId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				refuseWhen(validateRecordId('invoice', String(input.invoiceId ?? '')));
				const document = await findInvoiceDocument(caller.supabase, organisation.id, input.invoiceId as string);
				if (document === null) throw new BooksRefusal(`No invoice ${input.invoiceId} is in this organisation's books; list_invoices lists them.`);
				return describeInvoiceCosts(document.printedNumber, await readInvoiceCosts(caller.supabase, organisation.id, document.invoiceId));
			})
	}),
	...booksMarginActions
];
