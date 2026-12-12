import { contractPositionLimits as limits } from '$lib/data/contractPositionRules';
import { objectSchema, textField } from '../actionTypes';

const organisationIdField = textField('The organisation id, as list_organisations gives it');
const positionIdField = textField('The position id, as list_contract_positions gives it');

const positionWords = {
	topic: { type: 'string', description: 'What the position is about, such as Limitation of liability', maxLength: limits.longestTopic },
	stance: { type: 'string', description: 'What the company wants on it, in its own words', maxLength: limits.longestStance },
	fallback: { type: 'string', description: 'What it would accept at a push, if anything', maxLength: limits.longestFallback }
};

export const listPositionsSchema = objectSchema({ organisationId: organisationIdField }, ['organisationId']);
export const addPositionSchema = objectSchema({ organisationId: organisationIdField, ...positionWords }, ['organisationId', 'topic', 'stance']);
export const changePositionSchema = objectSchema({ organisationId: organisationIdField, positionId: positionIdField, ...positionWords }, ['organisationId', 'positionId', 'topic', 'stance']);
export const removePositionSchema = objectSchema({ organisationId: organisationIdField, positionId: positionIdField }, ['organisationId', 'positionId']);
export const startReviewSchema = objectSchema({ documentId: textField('The document id, as list_organisation_documents or list_project_documents gives it') }, ['documentId']);
