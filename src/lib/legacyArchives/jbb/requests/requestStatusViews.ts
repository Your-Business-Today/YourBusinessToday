import type { ArchivedRequest } from './archivedRequest';
import { matchesSearch, searchQuery } from './requestSearch';

/** The status views across the register: the requests still active, the closed ones, or all of them. */
export const StatusViews = { active: 'active', closed: 'closed', all: 'all' } as const;

export type StatusView = (typeof StatusViews)[keyof typeof StatusViews];

const viewLabels: Record<StatusView, string> = { active: 'Active', closed: 'Closed', all: 'All' };
const statusQuery = 'status';

/** The status view an address asks for, Active when it names none the register has. */
export function statusViewAskedFor(url: URL): StatusView {
	const asked = url.searchParams.get(statusQuery) ?? '';
	const views: string[] = Object.values(StatusViews);
	return views.includes(asked) ? (asked as StatusView) : StatusViews.active;
}

export function isInView(request: ArchivedRequest, view: StatusView): boolean {
	if (view === StatusViews.all) return true;
	return request.isClosed === (view === StatusViews.closed);
}

/** The requests a register shows for its view and search, with each view's count of the matches and those another view hides. */
export function requestsInView<Request extends ArchivedRequest>(requests: Request[], view: StatusView, search: string) {
	const matching = requests.filter((request) => matchesSearch(request, search));
	const shown = matching.filter((request) => isInView(request, view));
	const counts = viewCountsOf(matching);
	return { shown, counts, matchCount: shown.length, hiddenCount: matching.length - shown.length };
}

/** The view tabs, each keeping the search and showing how many of the matches it holds. */
export function statusTabsOf(registerHref: string, search: string, counts: Record<StatusView, number>) {
	return Object.values(StatusViews).map((view) => ({
		key: view,
		label: viewLabels[view],
		count: counts[view],
		href: viewHrefOf(registerHref, view, search)
	}));
}

/** The register's address for a view with the search kept. */
export function viewHrefOf(registerHref: string, view: StatusView, search: string): string {
	const query = new URLSearchParams({ [statusQuery]: view });
	if (search !== '') query.set(searchQuery, search);
	return `${registerHref}?${query}`;
}

function viewCountsOf(requests: ArchivedRequest[]): Record<StatusView, number> {
	const closedCount = requests.filter((request) => request.isClosed).length;
	return { active: requests.length - closedCount, closed: closedCount, all: requests.length };
}
