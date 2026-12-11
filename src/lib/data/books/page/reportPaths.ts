import { portalAddress } from '$lib/portal/portalAddress';
import { booksPathOf } from './booksPaths';
import { PeriodFieldNames, type AskedPeriod } from './booksPeriodQuery';

const reportsSegment = 'reports';
const downloadSegment = 'download';

/** The address's query for the days asked: only those a person gave, so a blank one keeps its default. */
function askedQueryOf(asked: AskedPeriod): string {
	const query = new URLSearchParams();
	if (asked.periodStart !== null) query.set(PeriodFieldNames.start, asked.periodStart);
	if (asked.periodEnd !== null) query.set(PeriodFieldNames.end, asked.periodEnd);
	const text = query.toString();
	return text === '' ? '' : `?${text}`;
}

/** The Reports section: every report the books keep, each to open or download. */
export function booksReportsPathOf(organisationId: string, asked: AskedPeriod): string {
	return `${booksPathOf(organisationId)}/${reportsSegment}${askedQueryOf(asked)}`;
}

/** One report over the days asked. */
export function reportPathOf(organisationId: string, reportKey: string, asked: AskedPeriod): string {
	return `${booksPathOf(organisationId)}/${reportsSegment}/${reportKey}${askedQueryOf(asked)}`;
}

/** One report over the days asked, as a CSV file a spreadsheet opens. */
export function reportDownloadPathOf(organisationId: string, reportKey: string, asked: AskedPeriod): string {
	return `${booksPathOf(organisationId)}/${reportsSegment}/${reportKey}/${downloadSegment}${askedQueryOf(asked)}`;
}

/** The same download as a full address, for a Claude to hand over. */
export function reportDownloadAddressOf(organisationId: string, reportKey: string, asked: AskedPeriod): string {
	return `${portalAddress.origin}${reportDownloadPathOf(organisationId, reportKey, asked)}`;
}
