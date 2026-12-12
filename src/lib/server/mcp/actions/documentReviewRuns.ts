import { describeReview } from './describeDocumentReview';
import { isUuid } from '$lib/data/isUuid';
import { isWholeNumberWithin } from '$lib/data/fieldChecks';
import { keepDocumentReview, readReviewsOn } from '$lib/server/documentReviews/documentReviewStore';
import { noReachableDocument, reachableDocument } from './documentPeople';
import { readText } from '../actionTypes';
import { reviewBasisFor } from '$lib/server/documentReviews/reviewBasis';
import { validateReviewFiled } from '$lib/projectDocuments/review/validateReviewFiled';
import type { McpCaller } from '../resolveMcpCaller';

type Input = Record<string, unknown>;

const versionRefusal = 'versionNumber is a version the document has kept, as read_organisation_document lists them — left out, the one it holds now';

async function documentReached(caller: McpCaller, input: Input) {
	const documentId = readText(input, 'documentId');
	if (!isUuid(documentId)) return null;
	const found = await reachableDocument(caller, documentId);
	return found === null ? null : found.document;
}

const firstVersion = 1;

function versionAsked(input: Input, versionNow: number): number | null {
	const { versionNumber } = input;
	if (versionNumber === undefined) return versionNow;
	const isKeptVersion = isWholeNumberWithin(versionNumber, firstVersion, versionNow);
	return isKeptVersion ? versionNumber : null;
}

export async function fileReview(caller: McpCaller, input: Input): Promise<string> {
	const document = await documentReached(caller, input);
	if (document === null) return noReachableDocument;
	const versionNumber = versionAsked(input, document.versionNumber);
	if (versionNumber === null) return `Not kept: ${versionRefusal}.`;
	const filed = validateReviewFiled(input, document.id, versionNumber);
	if (typeof filed === 'string') return `Not kept: ${filed}.`;
	const basis = await reviewBasisFor(caller.supabase, document);
	const reviewId = await keepDocumentReview(caller.supabase, filed, basis, caller.accountId);
	const reviews = await readReviewsOn(caller.supabase, document.id);
	const kept = reviews.filter(({ id }) => id === reviewId).map((review) => describeReview(review, reviews));
	return [`Kept on "${document.title}", where everyone who reaches it reads it.`, ...kept].join('\n');
}

export async function readReviews(caller: McpCaller, input: Input): Promise<string> {
	const document = await documentReached(caller, input);
	if (document === null) return noReachableDocument;
	const reviews = await readReviewsOn(caller.supabase, document.id);
	if (reviews.length === 0) return `"${document.title}" has no review yet.`;
	return [`Reviews of "${document.title}", the latest first:`, ...reviews.map((review) => describeReview(review, reviews))].join('\n');
}
