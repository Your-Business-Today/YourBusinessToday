import { approvedDecision, longestSendingBackReason, type ApprovableRecordKind, type ApprovalDecision } from '$lib/data/books/approvals/approvalDecisions';
import { decideOnInvoice, decideOnSchedule } from '$lib/server/books/approvals/decideApproval';
import type { DecisionAsked } from '$lib/server/books/approvals/approverGate';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, readText, textField, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { invoiceIdField } from './booksInvoiceFields';
import { billingScheduleIdField } from './booksBillingScheduleFields';
import type { McpCaller } from '../resolveMcpCaller';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The record a decision is on: its kind, the input that names it, and what the person calls it. */
export type DecisionTarget = { kind: ApprovableRecordKind; idField: 'invoiceId' | 'scheduleId'; words: string };

type DecisionDefinition = { decision: ApprovalDecision; target: DecisionTarget; guidance: string };

const idFields = { invoiceId: invoiceIdField, scheduleId: billingScheduleIdField };

const sendingBackReasonField = {
	...textField('What must change before it is approved, in the approver’s words; the drafter reads it'),
	maxLength: longestSendingBackReason
};

const deciders: Record<ApprovableRecordKind, (supabase: SupabaseClient, asked: DecisionAsked) => Promise<unknown>> = {
	invoice: decideOnInvoice,
	billing_schedule: decideOnSchedule
};

const whatHappens = (isApproving: boolean, target: DecisionTarget) =>
	isApproving
		? `approve a ${target.words} as it stands, as the person who holds the approving role, so it can be issued`
		: `send a ${target.words} back to its drafter with the reason, as the person who holds the approving role`;

function schemaOf({ decision, target }: DecisionDefinition) {
	const isApproving = decision === approvedDecision;
	const named = { organisationId: booksOrganisationField, [target.idField]: idFields[target.idField] };
	const required = ['organisationId', target.idField];
	if (isApproving) return objectSchema(named, required);
	return objectSchema({ ...named, reason: sendingBackReasonField }, [...required, 'reason']);
}

function runOf({ decision, target }: DecisionDefinition) {
	return async (caller: McpCaller, input: Record<string, unknown>, organisation: { id: string }) =>
		answerOrRefusal(booksRefusalOpenings.changing, async () => {
			const asked = { organisationId: organisation.id, recordId: input[target.idField], decision, reason: readText(input, 'reason'), accountId: caller.accountId };
			await deciders[target.kind](caller.supabase, asked);
			const done = decision === approvedDecision ? 'Approved' : 'Sent back';
			return `${done} the ${target.words}; it is kept with your name and the time.`;
		});
}

/** A connector action that approves a record, or sends it back, through the one door the site's presses use too. */
export function approvalDecisionAction(name: string, definition: DecisionDefinition): McpAction {
	const isApproving = definition.decision === approvedDecision;
	return moduleAction('books', {
		name,
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: whatHappens(isApproving, definition.target),
		guidance: definition.guidance,
		inputSchema: schemaOf(definition),
		run: runOf(definition)
	});
}
