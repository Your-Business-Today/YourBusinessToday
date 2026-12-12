import { documentReviewLimits as limits, everyClauseRating } from '$lib/data/documentReviewRules';
import { objectSchema, textField } from '../actionTypes';

const documentIdField = textField('The document id, as list_organisation_documents or list_project_documents gives it');

const clauseSchema = objectSchema(
	{
		clauseReference: { type: 'string', description: 'Which clause: its number or heading, as the document names it', maxLength: limits.longestClauseReference },
		clauseText: { type: 'string', description: 'The words of the clause that matter, quoted', maxLength: limits.longestClauseText },
		rating: { type: 'string', enum: everyClauseRating, description: 'acceptable to sign, negotiate, or unacceptable as written' },
		finding: { type: 'string', description: 'What the clause means for the company, against its positions', maxLength: limits.longestFinding },
		askFor: { type: 'string', description: 'What to ask the other side for, when the clause should change', maxLength: limits.longestAskFor }
	},
	['clauseReference', 'rating', 'finding']
);

export const fileReviewSchema = objectSchema(
	{
		documentId: documentIdField,
		versionNumber: { type: 'integer', minimum: 1, maximum: 9999, description: 'The version reviewed — left out, the version the document holds now' },
		summary: { type: 'string', description: 'The review in a paragraph: whether to sign and what matters most', maxLength: limits.longestSummary },
		clauses: { type: 'array', description: 'The review clause by clause, in reading order', items: clauseSchema, minItems: 1, maxItems: limits.mostClauses }
	},
	['documentId', 'summary', 'clauses']
);

export const readReviewsSchema = objectSchema({ documentId: documentIdField }, ['documentId']);
