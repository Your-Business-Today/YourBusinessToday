import { describeCisDeduction } from '$lib/data/books/cis/describeCisTaken';
import { amountBeforeVatOf } from '$lib/server/books/cis/billBeforeVat';
import { describeCisStatement } from '$lib/data/books/cis/describeCisStatement';
import { takeCisOnBill } from '$lib/server/books/cis/takeCisOnBill';
import { readCisStatement } from '$lib/server/books/cis/cisStatements';
import { supplierIdField } from '$lib/server/books/suppliers/supplierActionFields';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, textField, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { expenseIdField } from './booksExpenseFields';

const labourField = { type: 'number', description: 'How much of the bill is labour, in pounds, as the bill or the person says; the rest is its materials' };

export const taxMonthField = textField('The tax month, by the month it ends in, written as 2027-01 for 6 Dec 2026 to 5 Jan 2027');

const takeOnlyWhatTheBillSays =
	'Split the labour from the materials as the bill or the person says, never by a guess. CIS is taken only from a subcontractor with a ' +
	'status on the register, and posted when the bill is paid; taken again on the same bill, it replaces what was kept.';

export const booksCisDeductionActions: McpAction[] = [
	moduleAction('books', {
		name: 'take_cis_on_bill',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "take CIS off an unpaid bill from a subcontractor: split its labour from its materials and work the deduction at the subcontractor's status",
		guidance: takeOnlyWhatTheBillSays,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, expenseId: expenseIdField, labour: labourField }, ['organisationId', 'expenseId', 'labour']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const { expense, deduction } = await takeCisOnBill(caller.supabase, organisation.id, input);
				return describeCisDeduction(expense.supplier, amountBeforeVatOf(expense), deduction);
			})
	}),
	moduleAction('books', {
		name: 'read_cis_statement',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read a subcontractor's CIS payment and deduction statement for a tax month: each payment with its gross, materials and deduction",
		guidance: 'Give the person the statement as the answer says; it is what the contractor gives the subcontractor each month.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField, supplierId: supplierIdField, taxMonth: taxMonthField }, ['organisationId', 'supplierId', 'taxMonth']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const asked = { organisationId: organisation.id, contractorName: organisation.name, supplierId: input.supplierId, taxMonth: input.taxMonth };
				return describeCisStatement(await readCisStatement(caller.supabase, asked));
			})
	})
];
