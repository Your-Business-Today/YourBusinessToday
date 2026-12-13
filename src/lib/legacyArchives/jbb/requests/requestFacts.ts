import { inWholePounds } from './wholePounds';
import { keptDateOf, keptTextOf } from './requestReadings';
import type { ArchivedRequest } from './archivedRequest';
import { RequestKinds } from './requestWords';

type Fact = { label: string; value: string };

const noValueMark = '—';

/** The facts down the side of a request's page, in the portal's order: who raised it, its dates, its drawings and its value. */
export function requestFactsOf(request: ArchivedRequest): Fact[] {
	const { fields } = request;
	const facts: Fact[] = [
		{ label: 'Raised by', value: keptTextOf(fields.RaisedByEmail) },
		{ label: 'Issued', value: keptDateOf(request.issuedOn) },
		{ label: 'Response due', value: keptDateOf(fields.ResponseDue ?? '') },
		{ label: 'Days outstanding', value: daysOutstandingWords(request) },
		...closedFacts(request),
		{ label: 'Drawing / detail', value: keptTextOf(fields.DrawingRef) },
		{ label: 'Related drawing / spec', value: keptTextOf(fields.RelatedDrawingSpec) },
		...valueFacts(request),
		{ label: 'Created', value: keptDateOf(fields.RaisedAt ?? '') }
	];
	return facts;
}

function daysOutstandingWords(request: ArchivedRequest): string {
	if (request.daysOutstanding === null) return noValueMark;
	const overdue = request.isOverdue ? ' (overdue)' : '';
	return `${request.daysOutstanding}${overdue}`;
}

function closedFacts(request: ArchivedRequest): Fact[] {
	const closedAt = request.closedAt;
	if (!request.isClosed && closedAt === '') return [];
	return [{ label: 'Closed', value: keptDateOf(closedAt) }];
}

function valueFacts(request: ArchivedRequest): Fact[] {
	if (request.kind === RequestKinds.rfi) return [];
	return [{ label: 'Value', value: inWholePounds(request.value) }];
}
