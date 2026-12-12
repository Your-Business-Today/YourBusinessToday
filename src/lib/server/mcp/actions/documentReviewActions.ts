import { fileReview, readReviews } from './documentReviewRuns';
import { fileReviewSchema, readReviewsSchema } from './documentReviewSchemas';
import type { McpAction } from '../actionTypes';

/** The connector's half of a contract review: a person's own Claude files what it wrote, and anyone who reaches the document reads it. */
export const documentReviewActions: McpAction[] = [
	{
		name: 'record_document_review',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: 'keep a review of one version of a document, clause by clause, each rated with what to ask for',
		guidance:
			'You write the review yourself from the document: YBT calls no model. Rate each clause that matters, quote its words, say what it means for the company and what to ask for. A review is never changed: a fresh reading is a new review.',
		inputSchema: fileReviewSchema,
		run: fileReview
	},
	{
		name: 'read_document_reviews',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: 'every review kept on a document, clause by clause, with what changed rating since the last version',
		inputSchema: readReviewsSchema,
		run: readReviews
	}
];
