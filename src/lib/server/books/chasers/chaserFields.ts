import { chaserLimits } from '$lib/data/books/chasers/chaserRules';
import { chaseFields } from '$lib/server/books/chases/chaseFields';

const textField = (description: string) => ({ type: 'string', description });

/** The fields the chaser actions take, kept beside the door that checks them. */
export const chaserFields = {
	customerId: chaseFields.customerId,
	invoiceIds: { ...chaseFields.invoiceIds, description: 'The unpaid invoices the chaser covers, by their invoiceId as read_chaser_brief gives it' },
	nextChaseOn: { ...chaseFields.nextChaseOn, description: 'The day to chase again once it is sent, written as 2026-12-18; leave out to leave the invoices due to chase' },
	sendTo: { ...textField("The address to send it to; leave out to send to the customer's email in the books"), maxLength: chaserLimits.longestSendTo },
	subject: { ...textField('The subject line, as the brief gives it unless the person asks for another'), maxLength: chaserLimits.longestSubject },
	body: { ...textField('The words of the chaser in plain text, written to the wording rules the brief gives'), maxLength: chaserLimits.longestBody },
	draftId: textField('The chaser, by its draftId as list_chaser_drafts gives it')
};
