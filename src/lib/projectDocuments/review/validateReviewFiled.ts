import { documentReviewLimits as limits, everyClauseRating, type ClauseRating } from '$lib/data/documentReviewRules';
import { checkOptionalWords, checkRequiredWords, type FieldCheck } from '$lib/data/fieldChecks';
import type { ReviewedClause, ReviewFiled } from './documentReview';

export const summaryRefusal = `summary is the review in a paragraph: required, at most ${limits.longestSummary} characters`;
export const clausesRefusal =
	`clauses is the review clause by clause, in reading order: 1 to ${limits.mostClauses}, each with a clauseReference of at most ` +
	`${limits.longestClauseReference} characters, a rating of ${everyClauseRating.join(', ')}, a finding of at most ${limits.longestFinding}, ` +
	`and optionally clauseText of at most ${limits.longestClauseText} and askFor of at most ${limits.longestAskFor}`;

const blankAsNull = (words: string) => (words === '' ? null : words);

function checkOptional(value: unknown, longest: number): string | null | undefined {
	const check = checkOptionalWords(value ?? undefined, longest, clausesRefusal);
	if ('refusal' in check) return undefined;
	return blankAsNull(check.value);
}

function checkClause(value: unknown, index: number): ReviewedClause | null {
	if (typeof value !== 'object' || value === null) return null;
	const given = value as Record<string, unknown>;
	const reference = checkRequiredWords(given.clauseReference, limits.longestClauseReference, clausesRefusal);
	const finding = checkRequiredWords(given.finding, limits.longestFinding, clausesRefusal);
	const clauseText = checkOptional(given.clauseText, limits.longestClauseText);
	const askFor = checkOptional(given.askFor, limits.longestAskFor);
	const isRated = everyClauseRating.includes(given.rating as ClauseRating);
	const hasFailed = 'refusal' in reference || 'refusal' in finding || clauseText === undefined || askFor === undefined || !isRated;
	if (hasFailed) return null;
	return { position: index + 1, clauseReference: reference.value, clauseText, rating: given.rating as ClauseRating, finding: finding.value, askFor };
}

export function checkClauses(value: unknown): FieldCheck<ReviewedClause[]> {
	const isFittingList = Array.isArray(value) && value.length >= 1 && value.length <= limits.mostClauses;
	if (!isFittingList) return { refusal: clausesRefusal };
	const clauses = value.map(checkClause);
	if (clauses.includes(null)) return { refusal: clausesRefusal };
	return { value: clauses as ReviewedClause[] };
}

/** A review as filed, checked against its columns, or the refusal of the first field that does not fit. */
export function validateReviewFiled(input: Record<string, unknown>, documentId: string, versionNumber: number): ReviewFiled | string {
	const summary = checkRequiredWords(input.summary, limits.longestSummary, summaryRefusal);
	if ('refusal' in summary) return summary.refusal;
	const clauses = checkClauses(input.clauses);
	if ('refusal' in clauses) return clauses.refusal;
	return { documentId, versionNumber, summary: summary.value, clauses: clauses.value };
}
