import { isWithin, keptDayOf, sentenceDayOf } from './reportDates';
import { RequestKinds, RequestStatuses } from '../requests/requestWords';

type Fields = Record<string, string>;

/** The request status an RFI still being checked in-house holds, which no report prints. */
export const needsAction = '0';
const issuedVariation = '1';
const approvedVariation = '2';

/** A variation approved within the report's week, by the number the client knows it by. */
export type ApprovedVariation = { name: string; title: string; day: string };

/** Section 3's lines: every RFI put to the client and not yet closed, by number. */
export function decisionLinesOf(requests: Fields[], dateOfIssue: string): string[] {
	return requests
		.filter((fields) => fields.Kind === RequestKinds.rfi && fields.Status !== RequestStatuses.closed && fields.Status !== needsAction)
		.sort(byNumber)
		.map((fields) => `${fields.Title ?? ''} (${fields.Reference ?? ''}) · ${awaitingOf(fields.ResponseDue ?? '', dateOfIssue)}`);
}

function awaitingOf(responseDue: string, dateOfIssue: string): string {
	const due = keptDayOf(responseDue);
	const issued = keptDayOf(dateOfIssue);
	if (due === '' || issued === '' || due >= issued) return 'Awaiting response';
	return `Awaiting response, response was due ${sentenceDayOf(due)}`;
}

/** Section 4's lines: every variation issued to the client and unanswered, by number. */
export function variationLinesOf(variations: Fields[]): string[] {
	return variations
		.filter((fields) => fields.Status === issuedVariation)
		.sort(byNumber)
		.map((fields) => `${variationNameOf(fields)} — ${fields.Title ?? ''} · ${issuedOf(fields.IssuedAt ?? '')} — no response received`);
}

function issuedOf(issuedAt: string): string {
	const day = sentenceDayOf(issuedAt);
	return day === '' ? 'Issued' : `Issued ${day}`;
}

/** The variations approved within the week, by number. */
export function approvedInWeekOf(variations: Fields[], periodStart: string, periodEnd: string): ApprovedVariation[] {
	return variations
		.filter((fields) => fields.Status === approvedVariation && isWithin(fields.ApprovedAt ?? '', periodStart, periodEnd))
		.sort(byNumber)
		.map((fields) => ({ name: variationNameOf(fields), title: fields.Title ?? '', day: keptDayOf(fields.ApprovedAt ?? '') }));
}

/** A variation as the client knows it: "V72", or its reference where it was never numbered. */
export function variationNameOf(fields: Fields): string {
	const number = Number(fields.Number ?? '');
	return number > 0 ? `V${number}` : fields.Reference ?? '';
}

function byNumber(first: Fields, second: Fields): number {
	return Number(first.Number ?? '') - Number(second.Number ?? '');
}
