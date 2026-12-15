/** The pathway chips the project's Communications tab offered, its four sides of the client wall. */
export const projectCommunicationPathways = ['Client', 'Subcontractor', 'Supplier', 'Internal'] as const;

/** The pathway chips the audit trail offered. */
export const auditTrailPathways = ['Client', 'Subcontractor', 'Internal'] as const;

const allPathways = 'all';
const pathwayQuery = 'pathway';
const pagesQuery = 'pages';

/** The pathway an address asks for, among those a page offers; none when it asks for every pathway. */
export function pathwayAskedFor(url: URL, pathways: readonly string[]): string | null {
	const named = url.searchParams.get(pathwayQuery);
	return pathways.find((pathway) => pathway === named) ?? null;
}

/** The chips for a page's pathways, All first, each with the address that narrows the page to it. */
export function pathwayTabsOf(url: URL, pathways: readonly string[]) {
	const tabs = [allPathways, ...pathways].map((key) => ({ key, label: key === allPathways ? 'All' : key, count: null, href: hrefNarrowedTo(url, key) }));
	return { tabs, selectedKey: pathwayAskedFor(url, pathways) ?? allPathways };
}

function hrefNarrowedTo(url: URL, key: string): string {
	const query = new URLSearchParams(url.searchParams);
	query.delete(pathwayQuery);
	query.delete(pagesQuery);
	if (key !== allPathways) query.set(pathwayQuery, key);
	const search = query.toString();
	return search === '' ? url.pathname : `${url.pathname}?${search}`;
}

/** The items on a pathway, or every item when none is asked for. */
export function onPathway<Item extends { pathway: string }>(items: Item[], pathway: string | null): Item[] {
	if (pathway === null) return items;
	return items.filter((item) => item.pathway === pathway);
}
