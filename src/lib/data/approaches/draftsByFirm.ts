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

/** The drafts for firms the list does not show, so none waiting for review is hidden. */
export function draftsForFirmsNotListed(approaches: ProspectApproach[], listedNumbers: string[]): ProspectApproach[] {
	const listed = new Set(listedNumbers);
	return approaches.filter((approach) => isWaitingForReview(approach) && !listed.has(approach.companyNumber));
}

function isWaitingForReview(approach: ProspectApproach): boolean {
	return approach.state === approachStates.drafted;
}
