import type { ApproverRole } from '$lib/data/books/approvers/recordApprovers';

/** What the approver for bills decides: approve a bill as it stands, or hold it with the reason (migration 0342 holds the same list). */
export const billDecisions = ['approved', 'held'] as const;
export type BillDecision = (typeof billDecisions)[number];

export const approvedBill: BillDecision = 'approved';
export const heldBill: BillDecision = 'held';

/** The longest reason a bill is held with (migration 0342 holds the same limit). */
export const longestHoldingReason = 1000;

/** One decision on one bill, as kept: who decided, in which role and when, and for which bill. */
export type BillDecisionRecord = {
	decision: BillDecision;
	reason: string;
	approverRole: ApproverRole;
	billFingerprint: string;
	decidedByName: string;
	decidedAt: string;
};

/** Why a bill decision was refused, beyond the approver's own gate. */
export const billDecisionRefusals = {
	alreadyPaid: 'Only an unpaid bill is approved or held; this one is already paid.'
} as const;
