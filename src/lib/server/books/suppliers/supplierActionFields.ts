import { supplierGroups, supplierLimits } from '$lib/data/books/suppliers/supplierRules';
import { textField } from '$lib/server/mcp/actionTypes';

export const supplierIdField = textField('The supplier, by its id as list_suppliers gives it');

export const supplierGroupField = {
	type: 'string',
	enum: supplierGroups,
	description: 'Which group the supplier is kept in: suppliers, subcontractors, labour, staff or overheads'
};

export const supplierEmailField = { ...textField('Leave out, or the email remittances go to, as the person gave it'), maxLength: supplierLimits.longestEmail };

/** The bill behind a cost, each left out when the person did not give it. */
export const billFields = {
	reference: { ...textField('Leave out, or the supplier’s own reference on the bill, such as its invoice number'), maxLength: supplierLimits.longestReference },
	dueOn: textField('Leave out, or the day the bill falls due, as the bill says, written as 2026-12-31'),
	fileUrl: { ...textField('Leave out, or a link to the bill itself, starting https://'), maxLength: supplierLimits.longestFileUrl }
};
