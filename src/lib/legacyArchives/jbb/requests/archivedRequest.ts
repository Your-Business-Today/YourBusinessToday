import { daysOutstandingOf, isOverdueOf, issuedOnOf, type RequestDates } from './requestTiming';
import { RequestKinds, RequestStatuses, kindLongNameOf, kindShortNameOf, statusNameOf } from './requestWords';

/** One request as the portal's Requests table kept it, read as at the export. */
export type ArchivedRequest = {
	requestId: string;
	projectId: string;
	kind: string;
	kindShortName: string;
	kindLongName: string;
	keptReference: string;
	reference: string;
	displayNumber: string;
	title: string;
	statusName: string;
	isClosed: boolean;
	isMerged: boolean;
	impliesVariation: boolean;
	isCriticalPath: boolean;
	issuedOn: string;
	daysOutstanding: number | null;
	isOverdue: boolean;
	status: string;
	drawingRef: string;
	responseDue: string;
	value: string;
	closedAt: string;
	raisedAt: string;
	description: string;
	fields: Record<string, string>;
};

const keptTrue = 'true';
const numberWidth = 4;

/** A request from its archived row, its days outstanding counted on the day the portal was exported. */
export function archivedRequestOf(fields: Record<string, string>, asAt: string): ArchivedRequest {
	const kind = fields.Kind ?? '';
	const status = fields.Status ?? '';
	const dates = datesOf(fields, status === RequestStatuses.closed);
	const displayNumber = displayNumberOf(fields.Number ?? '');
	return {
		requestId: fields.RequestId ?? '',
		projectId: fields.ProjectId ?? '',
		kind,
		kindShortName: kindShortNameOf(kind),
		kindLongName: kindLongNameOf(kind),
		keptReference: fields.Reference ?? '',
		reference: primaryReferenceOf(kind, fields.Reference ?? '', displayNumber),
		displayNumber,
		title: fields.Title ?? '',
		statusName: statusNameOf(status),
		isClosed: dates.isClosed,
		isMerged: (fields.MergedIntoRequestId ?? '') !== '',
		impliesVariation: fields.ImpliesVariation === keptTrue,
		isCriticalPath: fields.CriticalPath === keptTrue,
		issuedOn: issuedOnOf(dates),
		daysOutstanding: daysOutstandingOf(dates, asAt),
		isOverdue: isOverdueOf(dates, asAt),
		status,
		...keptTextsOf(fields),
		fields
	};
}

/** The request's own number as the portal wrote it, REQ-0012; blank when it was never numbered. */
export function displayNumberOf(number: string): string {
	const asNumber = Number(number);
	if (!(asNumber > 0)) return '';
	return `REQ-${String(asNumber).padStart(numberWidth, '0')}`;
}

function keptTextsOf(fields: Record<string, string>) {
	return {
		drawingRef: fields.DrawingRef ?? '',
		responseDue: fields.ResponseDue ?? '',
		value: fields.Value ?? '',
		closedAt: fields.ClosedAt ?? '',
		raisedAt: fields.RaisedAt ?? '',
		description: fields.Description ?? ''
	};
}

function primaryReferenceOf(kind: string, keptReference: string, displayNumber: string): string {
	const isOfficialStage = kind !== RequestKinds.general && keptReference.trim() !== '';
	return isOfficialStage ? keptReference : displayNumber;
}

function datesOf(fields: Record<string, string>, isClosed: boolean): RequestDates {
	return {
		raisedAt: fields.RaisedAt ?? '',
		issuedAt: fields.IssuedAt ?? '',
		responseDue: fields.ResponseDue ?? '',
		respondedAt: fields.RespondedAt ?? '',
		closedAt: fields.ClosedAt ?? '',
		isClosed
	};
}
