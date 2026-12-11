import { cashflowGroups, dayOfMonthLimits } from '$lib/data/books/cashflow/weeks/cashflowGroups';

/** The fields the weekly grid's actions take, kept beside the door that checks them. */
export const cashflowWeekFields = {
	costCentreId: { type: 'string', description: "Leave out for the whole company, or a cost centre by its id as list_cost_centres gives it, to see its money alone" },
	group: {
		type: 'string',
		enum: [...cashflowGroups],
		description: 'The group the item counts in: receipts for money in; suppliers, subcontractors, labour, staff or overheads for money out'
	},
	dayOfMonth: {
		type: 'integer',
		minimum: dayOfMonthLimits.first,
		maximum: dayOfMonthLimits.last,
		description: `The day of each month it comes round, ${dayOfMonthLimits.first} to ${dayOfMonthLimits.last}; leave out for the first`
	}
};
