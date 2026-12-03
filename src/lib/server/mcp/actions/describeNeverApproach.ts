import { formatBritishDate } from '$lib/data/britishDate';
import { neverApproachReasonLabels } from '$lib/data/neverApproachRules';
import type { NeverApproachMark } from '$lib/server/network/getNeverApproachMark';

const mayBeApproached = 'Never approach: not marked.';

/** The mark read_person opens with, so a draft is never written for someone who must not be approached. */
export function describeNeverApproach(mark: NeverApproachMark | null): string {
	if (mark === null) return mayBeApproached;
	return `NEVER APPROACH: since ${formatBritishDate(mark.since)} they ${neverApproachReasonLabels[mark.reason]}. Draft nothing for them.`;
}
