import { formatBritishDate } from './britishDate';
import type { ClientStage } from './clientLifecycle';
import type { StaffMember } from '$lib/server/projects/getStaffDirectory';

/** Moving a record to this stage is the approval to serve it. */
export const approvedStage: ClientStage = 'prospect';

/** The latest move of a client to Prospect, as its history records it. */
export type ProspectApproval = { approverId: string | null; approvedAt: string };

export function isApprovalMove(stage: ClientStage): boolean {
	return stage === approvedStage;
}

/** An organisation that names no approver leaves the move open; one that names some keeps it to them. */
export function mayApproveProspects(approverIds: string[], accountId: string): boolean {
	if (approverIds.length === 0) return true;
	return approverIds.includes(accountId);
}

export function prospectApprovalRefusal(approverNames: string[]): string {
	const approvers = approverNames.length === 0 ? 'a named approver' : approverNames.join(' or ');
	return `Moving a lead to Prospect approves it as worth serving, and only ${approvers} can give that approval. Ask them to move it.`;
}

export function describeProspectApproval(approval: ProspectApproval, staffMembers: StaffMember[]): string {
	const approver = staffMembers.find((member) => member.id === approval.approverId);
	const approverName = approver?.name ?? 'someone no longer on the staff';
	return `Approved to serve by ${approverName} on ${formatBritishDate(approval.approvedAt)}`;
}
