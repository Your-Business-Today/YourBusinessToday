import { textField } from '../actionTypes';
import { expenseFields } from './booksExpenseFields';

const { description, vatRate, vatAmount, expenseAccountId, isPaidUpFront, costCentreId } = expenseFields;

const matchDetails = (description: string, properties: Record<string, unknown>, required: string[]) => ({
	type: 'object',
	description,
	properties,
	required,
	additionalProperties: false
});

export const bankLineMatchFields = {
	bankLineId: textField('The statement line, by its id as list_bank_lines gives it'),
	invoicePayment: matchDetails(
		"Give when money in paid an issued invoice: it is recorded on the invoice for the line's amount, dated the line's day",
		{ invoiceId: textField('The invoice, by its id as list_invoices gives it') },
		['invoiceId']
	),
	invoicePayments: matchDetails(
		"Give when money in paid two or more issued invoices at once: each is paid its share, and the shares add up to the line's amount",
		{
			payments: {
				type: 'array',
				description: 'Each invoice the line paid and how much of the line went to it, in pounds',
				items: {
					type: 'object',
					properties: { invoiceId: textField('The invoice, by its id as list_invoices gives it'), amount: { type: 'number', description: 'Its share of the line, such as 150.00' } },
					required: ['invoiceId', 'amount'],
					additionalProperties: false
				}
			}
		},
		['payments']
	),
	cost: matchDetails(
		"Give when money out paid a cost: it is kept as a cost paid that day, for the line's amount, from the statement's account",
		{
			supplier: textField('Leave out for the counterparty as the statement names it, or who the cost is from as the person named them'),
			description,
			vatRate,
			vatAmount,
			expenseAccountId,
			isPaidUpFront,
			costCentreId
		},
		[]
	),
	account: matchDetails(
		"Give when money moved between the statement's account and another, such as a loan account, share capital or a transfer",
		{
			accountId: textField('The other account, by its id as read_chart_of_accounts gives it'),
			description: textField('What the movement was, in the words the person gave, such as Loan from James')
		},
		['accountId', 'description']
	),
	existingJournal: matchDetails(
		"Give when the line is already in the books: the journal posts the line's amount to the statement's account on the line's day",
		{ journalId: textField("The journal, by its id as explain_account_balance on the statement's account gives it") },
		['journalId']
	)
};
