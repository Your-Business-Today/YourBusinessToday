import type { SupabaseClient } from '@supabase/supabase-js';
import { approvalRefusals, notTheApproverRefusal, sendingBackReasonRefusal } from '$lib/data/books/approvals/approvalRefusals';
import { approvedDecision } from '$lib/data/books/approvals/approvalDecisions';
import { noApprovalNeeded, type ApproverRole, type ChoosableRecordKind } from '$lib/data/books/approvers/recordApprovers';
import { readChosenApprovers } from '$lib/server/books/approvers/chosenApprovers';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { holdsApproverRole } from './holdsApproverRole';

/** A decision asked of the books: on which record, by whom, which way and why; any decision but an approval needs its reason. */
export type DecisionAsked = { organisationId: string; recordId: unknown; decision: string; reason: string; accountId: string };

/** The decider as the record keeps them: the role they decide in and their name. */
export type Decider = { role: ApproverRole; name: string };

/**
 * Lets the decision through only when it has its reason, the kind of record needs approving, and the decider holds the
 * role that approves it: invoices and billing schedules under the invoice approver, bills under the bill approver.
 */
export async function passApproverGate(supabase: SupabaseClient, asked: DecisionAsked, approves: ChoosableRecordKind): Promise<Decider> {
	const needsReason = asked.decision !== approvedDecision;
	refuseWhen(needsReason ? sendingBackReasonRefusal(asked.reason) : null);
	const chosen = await readChosenApprovers(supabase, asked.organisationId);
	const role = chosen[approves];
	refuseWhen(role === noApprovalNeeded ? approvalRefusals.needsNoApproval : null);
	const holder = { organisationId: asked.organisationId, accountId: asked.accountId };
	const isApprover = await holdsApproverRole(supabase, holder, role);
	refuseWhen(isApprover ? null : notTheApproverRefusal(role));
	return { role, name: await getDisplayNameOf(supabase, asked.accountId) };
}
