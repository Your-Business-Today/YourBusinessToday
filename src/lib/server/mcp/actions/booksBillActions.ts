import { readBillDetails } from '$lib/data/books/suppliers/billInput';
import type { BillDetails } from '$lib/data/books/suppliers/supplierRegister';
import { findExpense } from '$lib/server/books/expenses';
import { keepBill } from '$lib/server/books/suppliers/bills';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { expenseIdField } from './booksExpenseFields';
import { billFields } from '$lib/server/books/suppliers/supplierActionFields';

const keepWhatTheBillSays =
	'Keep the bill details as the bill or the person gives them: the supplier’s reference, the day it falls due and a link to it. ' +
	'They replace any kept before, so give every one the person wants kept.';

export const booksBillActions: McpAction[] = [
	moduleAction('books', {
		name: 'keep_bill',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "keep the bill behind one of an organisation's costs: the supplier's reference, the day it falls due and a link to the bill",
		guidance: keepWhatTheBillSays,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, expenseId: expenseIdField, ...billFields }, ['organisationId', 'expenseId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const bill = readBillDetails(input);
				refuseWhen(typeof bill === 'string' ? bill : null);
				const expense = await findExpense(caller.supabase, organisation.id, input.expenseId);
				await keepBill(caller.supabase, organisation.id, expense.id, bill as BillDetails);
				return `Kept the bill from ${expense.supplier} with the cost; read_supplier shows it on the supplier's register.`;
			})
	})
];
