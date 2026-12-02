/** How far the pipeline has got, firm by firm: picked, given an email, drafted for, waiting on a review, sent, replied, booked. */
export type ProspectingCounts = {
	pickedCount: number;
	emailsFoundCount: number;
	draftedCount: number;
	awaitingReviewCount: number;
	sentCount: number;
	repliedCount: number;
	bookedCount: number;
};

/** Why the batch to review is empty, read from how far the pipeline has got. */
export function describeEmptyBatch(counts: ProspectingCounts): string {
	if (counts.pickedCount === 0) return 'Nothing to review: YBT has not picked any firms yet. It picks each morning from the accounts it has read.';
	if (counts.emailsFoundCount === 0) return 'Nothing to review: no email has been found for a picked firm yet, so there is nothing to draft. The daily Claude run finds them.';
	return 'Nothing waiting for review. The daily Claude run drafts an approach here for each picked firm with an email.';
}

/** Why the picked list is empty. */
export const nothingPickedYet = 'Nothing picked yet: YBT picks firms each morning, in any trade, from the accounts it has read.';
