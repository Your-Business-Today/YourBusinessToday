import type { ApproverRole } from '$lib/data/books/approvers/recordApprovers';

/** The records an approver decides on (migration 0340 holds the same list). */
export const approvableRecordKinds = ['invoice', 'billing_schedule'] as const;
export type ApprovableRecordKind = (typeof approvableRecordKinds)[number];

/** What an approver decides: approve the draft as it stands, or send it back with the reason. */
export const approvalDecisions = ['approved', 'sent_back'] as const;
export type ApprovalDecision = (typeof approvalDecisions)[number];

export const approvedDecision: ApprovalDecision = 'approved';
export const sentBackDecision: ApprovalDecision = 'sent_back';

/** The longest reason a record is sent back with (migration 0340 holds the same limit). */
export const longestSendingBackReason = 1000;

/** One decision on one record, as kept: who decided, in which role and when, and for which draft. */
export type ApprovalDecisionRecord = {
	decision: ApprovalDecision;
	reason: string;
	approverRole: ApproverRole;
	draftFingerprint: string;
	decidedByName: string;
	decidedAt: string;
};

export const recordKindWords: Record<ApprovableRecordKind, string> = { invoice: 'invoice', billing_schedule: 'billing schedule' };
