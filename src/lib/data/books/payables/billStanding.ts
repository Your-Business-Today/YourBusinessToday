import { noApprovalNeeded, type ApproverRole } from '$lib/data/books/approvers/recordApprovers';
import { approvedBill, heldBill, type BillDecisionRecord } from './billDecisions';

/** Where a bill stands with its approver: none needed, waiting, approved as it stands, or held with the reason. */
export type BillStanding =
	| { state: 'not_needed' }
	| { state: 'awaiting'; role: ApproverRole }
	| { state: 'approved'; approval: BillDecisionRecord }
	| { state: 'held'; role: ApproverRole; hold: BillDecisionRecord };

export const billStates = { notNeeded: 'not_needed', awaiting: 'awaiting', approved: 'approved', held: 'held' } as const;

/** What the standing is read from: the role in force, the bill's latest decision and the bill as it stands now. */
export type BillEvidence = { role: ApproverRole; latest: BillDecisionRecord | null; fingerprint: string };

function standingAfter(latest: BillDecisionRecord, role: ApproverRole, fingerprint: string): BillStanding {
	if (latest.decision === heldBill) return { state: billStates.held, role, hold: latest };
	const isApproved = latest.decision === approvedBill;
	const isSameBill = latest.billFingerprint === fingerprint;
	if (isApproved && isSameBill) return { state: billStates.approved, approval: latest };
	return { state: billStates.awaiting, role };
}

/** A hold stands until the bill is approved; an approval stands only for the bill it was given on. */
export function billStandingOf(evidence: BillEvidence): BillStanding {
	const { role, latest, fingerprint } = evidence;
	if (role === noApprovalNeeded) return { state: billStates.notNeeded };
	if (latest === null) return { state: billStates.awaiting, role };
	return standingAfter(latest, role, fingerprint);
}

/** Whether the bill may go into a pay run: no approval needed, or approved. */
export function isClearedToPay(standing: BillStanding): boolean {
	return standing.state === billStates.notNeeded || standing.state === billStates.approved;
}

/** Whether the bill waits on its approver's decision, held or not yet decided. */
export function isWaitingOnApprover(standing: BillStanding): boolean {
	return standing.state === billStates.awaiting || standing.state === billStates.held;
}
