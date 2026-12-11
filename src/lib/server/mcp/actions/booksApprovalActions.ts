import { approvedDecision, sentBackDecision, type ApprovalDecision } from '$lib/data/books/approvals/approvalDecisions';
import { describeAwaitingApproval } from '$lib/data/books/approvals/describeAwaitingApproval';
import { readAwaitingApproval } from '$lib/server/books/approvals/awaitingApproval';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { booksOrganisationField } from './booksFields';
import { approvalDecisionAction, type DecisionTarget } from './booksApprovalDecisionAction';
import { booksBillApprovalActions } from './booksBillApprovalActions';
import { booksPayRunActions } from './booksPayRunActions';
import { booksPayRunApprovalActions } from './booksPayRunApprovalActions';

const decidingOnlyOnTheirWord =
	'Decide only when the person, who holds the approving role, says to, after reading the record back to them. ' +
	'Sending back needs their reason, in their words.';

const targets: Record<'invoice' | 'schedule', DecisionTarget> = {
	invoice: { kind: 'invoice', idField: 'invoiceId', words: 'draft invoice' },
	schedule: { kind: 'billing_schedule', idField: 'scheduleId', words: 'billing schedule' }
};

const decided = (decision: ApprovalDecision, target: DecisionTarget) => ({ decision, target, guidance: decidingOnlyOnTheirWord });

export const booksApprovalActions: McpAction[] = [
	moduleAction('books', {
		name: 'list_awaiting_approval',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list an organisation's draft invoices and billing schedules that wait for their approver, with any reason one was sent back",
		guidance: 'Give the person each record as the answer names it, with where it stands.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) =>
			describeAwaitingApproval(organisation.name, await readAwaitingApproval(caller.supabase, organisation.id))
	}),
	approvalDecisionAction('approve_invoice', decided(approvedDecision, targets.invoice)),
	approvalDecisionAction('send_invoice_back', decided(sentBackDecision, targets.invoice)),
	approvalDecisionAction('approve_billing_schedule', decided(approvedDecision, targets.schedule)),
	approvalDecisionAction('send_billing_schedule_back', decided(sentBackDecision, targets.schedule)),
	...booksBillApprovalActions,
	...booksPayRunActions,
	...booksPayRunApprovalActions
];
