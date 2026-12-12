import { addPosition, changePositionRun, listPositions, removePositionRun, useStarterPositions } from './contractPositionRuns';
import { addPositionSchema, changePositionSchema, listPositionsSchema, removePositionSchema, startReviewSchema } from './contractPositionSchemas';
import { startDocumentReview } from './startDocumentReview';
import type { McpAction } from '../actionTypes';

const onTheirWord = 'Change positions only on the person’s word, in their words.';

const positionAction = (name: string, isWrite: boolean, summary: string, inputSchema: Record<string, unknown>, run: McpAction['run']): McpAction => ({
	name,
	area: 'organisations',
	audience: 'everyone',
	isWrite,
	summary,
	guidance: isWrite ? onTheirWord : undefined,
	inputSchema,
	run
});

/** The connector's half of a company's contract positions, and the start of a review against them. */
export const contractPositionActions: McpAction[] = [
	positionAction('list_contract_positions', false, 'the company’s own contract positions: what it wants on each topic, and what it would accept at a push', listPositionsSchema, listPositions),
	positionAction('add_contract_position', true, 'add a contract position to the company’s list', addPositionSchema, addPosition),
	positionAction('update_contract_position', true, 'reword one of the company’s contract positions', changePositionSchema, changePositionRun),
	positionAction('remove_contract_position', true, 'take one of the company’s contract positions off its list', removePositionSchema, removePositionRun),
	positionAction('use_starter_contract_positions', true, 'give a company with no positions the starter set, for it to edit', listPositionsSchema, useStarterPositions),
	{
		...positionAction('start_document_review', false, 'the steps, the company’s positions and the document’s words, for you to review a contract and file it with record_document_review', startReviewSchema, startDocumentReview),
		guidance: 'Follow the steps it gives, write the review yourself, then file it with record_document_review. YBT calls no model.'
	}
];
