import { contractReviewSteps } from '$lib/server/documentReviews/contractReviewSteps';
import { describeContractPositions } from './describeContractPositions';
import { findDocumentVersion } from '$lib/server/projectDocuments/findDocumentVersions';
import { isUuid } from '$lib/data/isUuid';
import { noReachableDocument, reachableDocument } from './documentPeople';
import { positionsForDocument } from '$lib/server/documentReviews/reviewBasis';
import { readText } from '../actionTypes';
import { readVersionAsText } from '$lib/server/documentReviews/versionAsText';
import type { McpCaller } from '../resolveMcpCaller';

const unreadableFile = 'This version is a file that cannot be read out as text (only written documents, Word and PDF can). Read it with read_organisation_document, which gives a link to fetch it.';

/** Hands a person's Claude what it needs to review a contract: the steps, the company's positions and the document's words, at the version it holds now. */
export async function startDocumentReview(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const documentId = readText(input, 'documentId');
	if (!isUuid(documentId)) return noReachableDocument;
	const found = await reachableDocument(caller, documentId);
	if (found === null) return noReachableDocument;
	const { document } = found;
	const { supabase } = caller;
	const version = await findDocumentVersion(supabase, document.id, document.versionNumber);
	const words = version === null ? null : await readVersionAsText(supabase, version);
	const positions = await positionsForDocument(supabase, document);
	const body = words ?? unreadableFile;
	return [
		contractReviewSteps,
		`\nThe company's positions:\n${describeContractPositions(positions)}`,
		`\nThe document: "${document.title}", version ${document.versionNumber} (document id: ${document.id})\n\n${body}`
	].join('\n');
}
