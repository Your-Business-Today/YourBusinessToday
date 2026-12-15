import { newestFirst, type ArchivedAuditEvent } from './auditEvents';
import { auditTrailPathways, onPathway, pathwayAskedFor } from './pathways';

const pageSize = 50;
const QueryKeys = { event: 'event', project: 'project', pages: 'pages' } as const;

/** The filters an address asks the audit trail for: a pathway, a kind of event, a project and how many pages are shown. */
export type AuditTrailFilters = { pathway: string | null; eventType: string; projectId: string; pageCount: number };

/** The filters the address asks for; an unreadable page count shows the first page. */
export function auditTrailFiltersOf(url: URL): AuditTrailFilters {
	const pageCount = Number.parseInt(url.searchParams.get(QueryKeys.pages) ?? '', 10);
	return {
		pathway: pathwayAskedFor(url, auditTrailPathways),
		eventType: url.searchParams.get(QueryKeys.event) ?? '',
		projectId: url.searchParams.get(QueryKeys.project) ?? '',
		pageCount: Number.isInteger(pageCount) && pageCount > 1 ? pageCount : 1
	};
}

/** The audit trail as the filters narrow it, newest first, as many pages as were asked for, and the address that shows one page more. */
export function auditTrailPageOf(events: ArchivedAuditEvent[], filters: AuditTrailFilters, url: URL) {
	const narrowed = newestFirst(onPathway(events, filters.pathway).filter((event) => isKept(event, filters)));
	const shownCount = filters.pageCount * pageSize;
	const hasMore = narrowed.length > shownCount;
	const shownEvents = narrowed.slice(0, shownCount);
	return {
		events: shownEvents,
		shownCount: shownEvents.length,
		total: narrowed.length,
		moreHref: hasMore ? hrefWithPages(url, filters.pageCount + 1) : null
	};
}

function isKept(event: ArchivedAuditEvent, { eventType, projectId }: AuditTrailFilters): boolean {
	const isEventAskedFor = eventType === '' || event.eventType === eventType;
	const isProjectAskedFor = projectId === '' || event.projectId === projectId;
	return isEventAskedFor && isProjectAskedFor;
}

function hrefWithPages(url: URL, pageCount: number): string {
	const query = new URLSearchParams(url.searchParams);
	query.set(QueryKeys.pages, String(pageCount));
	return `${url.pathname}?${query.toString()}`;
}

/** The kinds of event the export holds, for the filter, in the order the portal numbered them. */
export function eventTypeOptionsOf(events: ArchivedAuditEvent[]) {
	const byType = new Map(events.map(({ eventType, eventLabel }) => [eventType, eventLabel]));
	return [...byType].sort(([first], [second]) => Number(first) - Number(second)).map(([value, label]) => ({ value, label }));
}
