import { formatUkDateTime } from '$lib/data/britishDate';
import { approverRoleLabels, type ApproverRole } from '$lib/data/books/approvers/recordApprovers';
import type { ApprovalDecisionRecord } from './approvalDecisions';
import { approvalStates, type ApprovalStanding } from './approvalStanding';

const givenBy = (decision: ApprovalDecisionRecord) => `${decision.decidedByName} on ${formatUkDateTime(decision.decidedAt)}`;

function awaitingWords(role: ApproverRole, sentBack: ApprovalDecisionRecord | null): string {
	const awaiting = `Awaiting approval by ${approverRoleLabels[role].toLowerCase()}; issuing is refused until then.`;
	if (sentBack === null) return awaiting;
	return `${awaiting} Sent back by ${givenBy(sentBack)}: ${sentBack.reason}`;
}

/** Where the draft stands with its approval, in one sentence, the same on the site and the connector. */
export function describeApprovalStanding(standing: ApprovalStanding): string {
	if (standing.state === approvalStates.notNeeded) return 'Needs no approval.';
	if (standing.state === approvalStates.awaiting) return awaitingWords(standing.role, standing.sentBack);
	if (standing.isThroughSchedule) return `Approved with its billing schedule, by ${givenBy(standing.approval)}.`;
	return `Approved by ${givenBy(standing.approval)}.`;
}
