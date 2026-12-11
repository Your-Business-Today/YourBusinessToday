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
	},
	isProposed: { type: 'boolean', description: 'True when the item is only proposed, such as a hire not yet agreed: the grid shows it apart and it can be left out. Leave out for false' },
	isLeavingOutProposed: { type: 'boolean', description: 'True to leave proposed items out of the counting; they are still shown apart. Leave out to count them' },
	weekOf: { type: 'string', format: 'date', description: 'The Monday the week starts on, as read_cashflow_weeks lists it' }
};
