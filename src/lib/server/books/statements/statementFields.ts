import { statementLimits, statementLineKinds } from '$lib/data/books/statements/statementRules';

const textField = (description: string) => ({ type: 'string', description });

const lineField = {
	type: 'object',
	properties: {
		lineOn: textField('The day on the line, written as 2026-11-30'),
		kind: { type: 'string', enum: [...statementLineKinds], description: 'invoice, credit (a credit note) or payment (a payment the supplier received)' },
		reference: { ...textField('The supplier’s reference on the line, as printed; leave out when it has none'), maxLength: statementLimits.longestReference },
		amount: { type: 'number', description: 'The amount on the line in pounds, above zero, such as 120.50' }
	},
	required: ['lineOn', 'kind', 'amount'],
	additionalProperties: false
};

/** The fields the supplier statement actions take, kept beside the door that checks them. */
export const statementFields = {
	supplierId: textField('The supplier, by its id as list_suppliers gives it'),
	statementOn: textField('The day the statement is made up to, as printed on it, written as 2026-11-30'),
	lines: { type: 'array', maxItems: statementLimits.mostLines, items: lineField, description: 'Every line of the statement, in its order, as printed' },
	statementId: textField('The statement, by its id as list_supplier_statements gives it'),
	lineId: textField('The statement line, by its id as read_supplier_statement gives it'),
	expenseId: textField('The bill to match the line to, by its expenseId as read_supplier_statement or read_supplier gives it; leave out to take the match off')
};
