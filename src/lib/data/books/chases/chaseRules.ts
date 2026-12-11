/** How a customer was chased (migration 0346 holds the same list). */
export const chaseMethods = ['email', 'phone', 'letter', 'in_person', 'other'] as const;
export type ChaseMethod = (typeof chaseMethods)[number];

export const chaseMethodLabels: Record<ChaseMethod, string> = { email: 'Email', phone: 'Phone', letter: 'Letter', in_person: 'In person', other: 'Other' };

/** The limits a chase and a hold are kept within (migration 0346 holds the same longest note and reason). */
export const chaseLimits = { longestNote: 2000, longestReason: 500, mostInvoices: 200 } as const;

/** Why a chase, a hold or a release was refused, each naming what it takes. */
export const chaseRefusals = {
	methodUnknown: `method is one of ${chaseMethods.join(', ')}.`,
	noteTooLong: `note is at most ${chaseLimits.longestNote} characters.`,
	noInvoices: 'invoiceIds is needed: name at least one invoice the chase covers, as read_customer_chases lists them.',
	tooManyInvoices: `invoiceIds is at most ${chaseLimits.mostInvoices} invoices.`,
	invoiceNotOwed: "That invoice is not one this customer still owes; read_customer_chases lists the customer's unpaid invoices.",
	noReason: 'reason is needed: say why the invoice is held off chase.',
	reasonTooLong: `reason is at most ${chaseLimits.longestReason} characters.`,
	alreadyHeld: 'That invoice is held off chase already; release_invoice_chase_hold ends the hold.',
	notHeld: 'That invoice is not held off chase, so there is no hold to end.'
} as const;
