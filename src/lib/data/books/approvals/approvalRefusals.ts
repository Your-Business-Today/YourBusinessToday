import { approverRoleLabels, type ApproverRole } from '$lib/data/books/approvers/recordApprovers';
import { longestSendingBackReason } from './approvalDecisions';

/** Why an approval or a sending back was refused, each naming what it takes. */
export const approvalRefusals = {
	reasonMissing: 'reason is needed when a record is sent back or held: say what must change.',
	reasonTooLong: `reason is at most ${longestSendingBackReason} characters.`,
	notADraftInvoice: 'Only a draft invoice waits for approval; this one is already issued, paid or void.',
	needsNoApproval: 'The organisation needs nobody to approve this kind of record, so there is nothing to decide. set_record_approver changes that.'
} as const;

export function notTheApproverRefusal(role: ApproverRole): string {
	return `Only ${approverRoleLabels[role].toLowerCase()} decides this; you do not hold that role. read_record_approvers names who does.`;
}

/** The reason a record is sent back with, or why it cannot be. */
export function sendingBackReasonRefusal(reason: string): string | null {
	const trimmedReason = reason.trim();
	if (trimmedReason.length === 0) return approvalRefusals.reasonMissing;
	if (reason.length > longestSendingBackReason) return approvalRefusals.reasonTooLong;
	return null;
}
