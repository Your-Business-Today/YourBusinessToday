import { formatUkDateTime } from '$lib/data/britishDate';
import { approverRoleLabels, type ApproverRole } from '$lib/data/books/approvers/recordApprovers';
import type { BillDecisionRecord } from './billDecisions';
import { billStates, type BillStanding } from './billStanding';

const givenBy = (decision: BillDecisionRecord) => `${decision.decidedByName} on ${formatUkDateTime(decision.decidedAt)}`;

const heldWords = (hold: BillDecisionRecord) => `Held by ${givenBy(hold)}: ${hold.reason}`;

const awaitingWords = (role: ApproverRole) => `Awaiting approval by ${approverRoleLabels[role].toLowerCase()}; it is not paid until then.`;

/** Where the bill stands with its approver, in one sentence, the same on the site and the connector. */
export function describeBillStanding(standing: BillStanding): string {
	if (standing.state === billStates.notNeeded) return 'Needs no approval.';
	if (standing.state === billStates.awaiting) return awaitingWords(standing.role);
	if (standing.state === billStates.held) return heldWords(standing.hold);
	return `Approved by ${givenBy(standing.approval)}.`;
}
