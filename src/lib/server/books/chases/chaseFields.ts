import { chaseLimits, chaseMethods } from '$lib/data/books/chases/chaseRules';

const textField = (description: string) => ({ type: 'string', description });
const dayField = (description: string) => textField(`${description}, written as 2026-12-11`);

/** The fields the chase register actions take, kept beside the door that checks them. */
export const chaseFields = {
	customerId: textField('The customer, by its id as read_aged_debts gives it'),
	chasedOn: dayField('The day the customer was chased'),
	method: { type: 'string', enum: [...chaseMethods], description: 'How they were chased: email, phone, letter, in_person or other' },
	note: { ...textField('What was said, in a sentence or two; leave out when there is nothing to add'), maxLength: chaseLimits.longestNote },
	promisedAmount: { type: 'number', description: 'What the customer promised to pay, in pounds, above zero; leave out when nothing was promised' },
	promisedOn: dayField('The day the customer promised to pay by; leave out when no day was promised'),
	nextChaseOn: dayField('The day to chase again; leave out when none is set, which leaves the invoices due to chase'),
	invoiceIds: {
		type: 'array',
		items: { type: 'string' },
		maxItems: chaseLimits.mostInvoices,
		description: 'The unpaid invoices the chase covers, by their invoiceId as read_customer_chases gives it'
	},
	invoiceId: textField('The unpaid invoice, by its invoiceId as read_customer_chases gives it'),
	reason: { ...textField('Why the invoice is held off chase, such as a dispute or an agreed payment plan'), maxLength: chaseLimits.longestReason }
};
