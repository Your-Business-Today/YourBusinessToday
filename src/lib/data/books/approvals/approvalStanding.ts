import { noApprovalNeeded, type ApproverRole } from '$lib/data/books/approvers/recordApprovers';
import { approvedDecision, sentBackDecision, type ApprovalDecisionRecord } from './approvalDecisions';

/** Where a draft stands with its approval: none needed, waiting (perhaps sent back with a reason), or approved. */
export type ApprovalStanding =
	| { state: 'not_needed' }
	| { state: 'awaiting'; role: ApproverRole; sentBack: ApprovalDecisionRecord | null }
	| { state: 'approved'; approval: ApprovalDecisionRecord; isThroughSchedule: boolean };

export const approvalStates = { notNeeded: 'not_needed', awaiting: 'awaiting', approved: 'approved' } as const;

/** What the standing is read from: the role in force, the record's latest decision and its draft now, and its schedule's. */
export type ApprovalEvidence = {
	role: ApproverRole;
	latest: ApprovalDecisionRecord | null;
	fingerprint: string;
	scheduleApproval: ApprovalDecisionRecord | null;
};

/** An approval stands only for the draft it was given on: once the draft changes, it waits again. */
function approvalOf(decision: ApprovalDecisionRecord | null, fingerprint: string | null): ApprovalDecisionRecord | null {
	if (decision === null) return null;
	const isApproved = decision.decision === approvedDecision;
	const isSameDraft = fingerprint === null || decision.draftFingerprint === fingerprint;
	return isApproved && isSameDraft ? decision : null;
}

function sentBackOf(decision: ApprovalDecisionRecord | null): ApprovalDecisionRecord | null {
	if (decision === null) return null;
	return decision.decision === sentBackDecision ? decision : null;
}

/** A record raised by an approved schedule needs no second approval; otherwise its own latest decision decides. */
export function approvalStandingOf(evidence: ApprovalEvidence): ApprovalStanding {
	const { role, latest, fingerprint, scheduleApproval } = evidence;
	if (role === noApprovalNeeded) return { state: approvalStates.notNeeded };
	const ownApproval = approvalOf(latest, fingerprint);
	if (ownApproval !== null) return { state: approvalStates.approved, approval: ownApproval, isThroughSchedule: false };
	const scheduled = approvalOf(scheduleApproval, null);
	if (scheduled !== null) return { state: approvalStates.approved, approval: scheduled, isThroughSchedule: true };
	return { state: approvalStates.awaiting, role, sentBack: sentBackOf(latest) };
}

/** Whether the draft may be issued: no approval needed, or approved. */
export function isClearedToIssue(standing: ApprovalStanding): boolean {
	return standing.state !== approvalStates.awaiting;
}
