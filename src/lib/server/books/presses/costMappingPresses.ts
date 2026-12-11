import type { BooksPressDefinition } from './booksPress';

type Params = Partial<Record<string, string>>;

/** Each row of the mapping form as one share, the rows with no invoice chosen left out. */
function allocationsOf(form: FormData): { invoiceId: string; amount: string }[] {
	const invoiceIds = form.getAll('invoiceId').map(String);
	const amounts = form.getAll('amount').map(String);
	return invoiceIds.map((invoiceId, row) => ({ invoiceId, amount: amounts[row] ?? '' })).filter((allocation) => allocation.invoiceId !== '');
}

/** The press that maps a cost to the invoices it earned, with the connector action it runs. */
export const costMappingPresses = {
	mapCost: { actionName: 'map_cost', fieldsOf: (form, params: Params) => ({ expenseId: params.expenseId ?? '', allocations: allocationsOf(form) }) }
} satisfies Record<string, BooksPressDefinition>;
