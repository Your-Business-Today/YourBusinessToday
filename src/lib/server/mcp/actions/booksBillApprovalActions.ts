import { approvedBill, heldBill, longestHoldingReason, type BillDecision } from '$lib/data/books/payables/billDecisions';
import { describePayables } from '$lib/data/books/payables/describePayables';
import { decideOnBill } from '$lib/server/books/payables/decideOnBill';
import { readPayables } from '$lib/server/books/payables/payables';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, readText, textField, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { expenseIdField } from './booksExpenseFields';

const decidingOnlyOnTheirWord =
	'Decide only when the person, who holds the role that approves bills, says to, after reading the bill back to them. ' +
	'Holding needs their reason, in their words.';

const holdingReasonField = { ...textField('Why the bill is held, in the approver’s words; whoever pays bills reads it'), maxLength: longestHoldingReason };

const decisionWords: Record<BillDecision, { summary: string; done: string }> = {
	approved: { summary: 'approve an unpaid bill as it stands, as the person named to approve bills, so it can be paid', done: 'Approved' },
	held: { summary: 'hold an unpaid bill with the reason, as the person named to approve bills, so it is not paid', done: 'Held' }
};

function schemaOf(decision: BillDecision) {
	const named = { organisationId: booksOrganisationField, expenseId: expenseIdField };
	const required = ['organisationId', 'expenseId'];
	if (decision === approvedBill) return objectSchema(named, required);
	return objectSchema({ ...named, reason: holdingReasonField }, [...required, 'reason']);
}

function billDecisionAction(name: string, decision: BillDecision): McpAction {
	const words = decisionWords[decision];
	return moduleAction('books', {
		name,
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: words.summary,
		guidance: decidingOnlyOnTheirWord,
		inputSchema: schemaOf(decision),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.changing, async () => {
				const asked = { organisationId: organisation.id, recordId: input.expenseId, decision, reason: readText(input, 'reason'), accountId: caller.accountId };
				const expense = await decideOnBill(caller.supabase, asked);
				return `${words.done} the bill from ${expense.supplier}; it is kept with your name and the time.`;
			})
	});
}

export const booksBillApprovalActions: McpAction[] = [
	moduleAction('books', {
		name: 'list_payables',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list an organisation's unpaid bills, soonest due first, overdue ones marked, each approved, held or waiting for its approver",
		guidance: 'Give the person each bill as the answer names it, overdue ones first, with where it stands.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) => describePayables(organisation.name, await readPayables(caller.supabase, organisation.id))
	}),
	billDecisionAction('approve_bill', approvedBill),
	billDecisionAction('hold_bill', heldBill)
];
