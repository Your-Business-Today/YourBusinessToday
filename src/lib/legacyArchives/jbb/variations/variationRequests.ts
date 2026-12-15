import { archivedRequestOf } from '../requests/archivedRequest';
import { requestHrefOf } from '../requests/requestRegister';

/** The request a variation came from, as its register's Request column linked it. */
export type VariationRequest = { href: string; label: string; searchedText: string };

const noReference = '(no ref)';

/** The kept requests by id, each with its link, the reference it showed and the words the register searched in it. */
export function variationRequestsOf(requestRows: Record<string, string>[], asAt: string): Map<string, VariationRequest> {
	const requests = requestRows.map((fields) => archivedRequestOf(fields, asAt));
	return new Map(requests.map((request) => [request.requestId, requestLinkOf(request)]));
}

function requestLinkOf(request: ReturnType<typeof archivedRequestOf>): VariationRequest {
	const kept = request.keptReference.trim();
	const label = kept !== '' ? kept : request.displayNumber || noReference;
	const searchedText = [kept, request.displayNumber, request.title].join('\n');
	return { href: requestHrefOf(request), label, searchedText };
}
