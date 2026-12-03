import { approachStates } from './approachRules';
import type { ProspectApproach } from './approach';

/** The drafts waiting for review, firm by firm, keyed by company number, so each sits under its firm's row. */
export function draftsByFirm(approaches: ProspectApproach[]): Map<string, ProspectApproach[]> {
	const byFirm = new Map<string, ProspectApproach[]>();
	for (const draft of approaches.filter(isWaitingForReview)) {
		byFirm.set(draft.companyNumber, [...(byFirm.get(draft.companyNumber) ?? []), draft]);
	}
	return byFirm;
}

function isWaitingForReview(approach: ProspectApproach): boolean {
	return approach.state === approachStates.drafted;
}
