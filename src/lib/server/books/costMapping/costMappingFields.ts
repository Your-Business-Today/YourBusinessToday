import { costAllocationLimits } from '$lib/data/books/costMapping/costAllocationRules';

/** The fields the cost mapping actions take, kept beside the door that checks them. */
export const costMappingFields = {
	expenseId: { type: 'string', format: 'uuid', description: 'The cost, by its id as list_expenses or list_costs_to_map gives it' },
	allocations: {
		type: 'array',
		maxItems: costAllocationLimits.mostInvoices,
		description: "Every invoice the cost is mapped to and the amount of the cost each carries, together at most the cost's amount; replaces what was mapped before. Empty to leave the cost unmapped",
		items: {
			type: 'object',
			properties: {
				invoiceId: { type: 'string', format: 'uuid', description: 'The invoice, by its id as list_invoices gives it' },
				amount: { type: ['number', 'string'], description: 'The amount of the cost this invoice carries, in pounds above zero, such as 120.50' }
			},
			required: ['invoiceId', 'amount']
		}
	}
};
