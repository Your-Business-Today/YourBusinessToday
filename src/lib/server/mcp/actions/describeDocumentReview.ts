import { clauseRatingWords } from '$lib/data/documentReviewRules';
import { clauseChangesSince, clauseChangeKinds, reviewBefore, type ClauseChange } from '$lib/projectDocuments/review/reviewChanges';
import { formatUkDateTime } from '$lib/data/britishDate';
import type { DocumentReview, ReviewedClause } from '$lib/projectDocuments/review/documentReview';

function changeWords(change: ClauseChange | undefined): string {
	if (change === undefined) return '';
	if (change.kind === clauseChangeKinds.new) return ' [new since the last review]';
	return ` [was ${clauseRatingWords[change.ratingBefore]}]`;
}

function describeClause(clause: ReviewedClause, change: ClauseChange | undefined): string {
	const lines = [`  ${clause.position}. ${clause.clauseReference}: ${clauseRatingWords[clause.rating]}${changeWords(change)}`, `     ${clause.finding}`];
	if (clause.askFor !== null) lines.push(`     Ask for: ${clause.askFor}`);
	return lines.join('\n');
}

/** One review as the connector says it: its version, summary, and every clause with its rating and any change since the last version's review. */
export function describeReview(review: DocumentReview, reviews: DocumentReview[]): string {
	const changes = clauseChangesSince(review, reviewBefore(review, reviews));
	const heading = `- Review of version ${review.versionNumber}, ${formatUkDateTime(review.reviewedAt)} (review id: ${review.id})\n  ${review.summary}`;
	const clauses = review.clauses.map((clause) => describeClause(clause, changes.get(clause.position)));
	return [heading, ...clauses].join('\n');
}
