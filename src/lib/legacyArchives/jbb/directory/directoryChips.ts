import { belowCoverStanding, DirectoryQuery, everyStanding, passesStanding } from './directoryFilters';
import { statusLabelOf, type ComplianceStatus } from '../compliance/complianceStanding';
import type { ArchivedFirm } from './archivedFirm';
import type { FirmStandings } from './firmStandings';

/** The directory's groups, as its chips named them; the companies are the directory's own. */
export const directoryGroups = { clients: 'Clients', architects: 'Architects', subcontractors: 'Subcontractors' } as const;

export type DirectoryGroup = keyof typeof directoryGroups;

export const companiesGroup: DirectoryGroup = 'subcontractors';
const standingsInReadingOrder: ComplianceStatus[] = ['expired', 'expiringSoon', 'current', 'missing'];
const belowCoverLabel = 'Below £5m PL';

/** The group an address asks for, the companies when it names none. */
export function directoryGroupOf(url: URL): DirectoryGroup {
	const asked = url.searchParams.get(DirectoryQuery.group) ?? '';
	const groups = Object.keys(directoryGroups) as DirectoryGroup[];
	return groups.find((group) => group === asked) ?? companiesGroup;
}

/** The group chips, each with the address that opens it afresh. */
export function groupTabsOf(url: URL) {
	const groups = Object.entries(directoryGroups) as [DirectoryGroup, string][];
	return groups.map(([key, label]) => ({ key, label, count: null, href: groupHrefOf(url, key) }));
}

function groupHrefOf(url: URL, key: DirectoryGroup): string {
	if (key === companiesGroup) return url.pathname;
	return `${url.pathname}?${DirectoryQuery.group}=${key}`;
}

/** The compliance chips: All, each standing in reading order, then Below £5m PL, each counted over the directory. */
export function standingTabsOf(url: URL, firms: ArchivedFirm[], standings: FirmStandings) {
	const countOf = (key: string) => firms.filter((firm) => passesStanding(firm, key, standings)).length;
	const chip = (key: string, label: string) => {
		const narrowing: [string, string][] = key === everyStanding ? [] : [[DirectoryQuery.standing, key]];
		return { key, label, count: key === everyStanding ? null : countOf(key), href: hrefWith(url, [DirectoryQuery.standing], narrowing) };
	};
	const statusChips = standingsInReadingOrder.map((status) => chip(status, statusLabelOf(status)));
	return [chip(everyStanding, 'All'), ...statusChips, chip(belowCoverStanding, belowCoverLabel)];
}

function hrefWith(url: URL, cleared: string[], set: [string, string][]): string {
	const query = new URLSearchParams(url.searchParams);
	cleared.forEach((name) => query.delete(name));
	set.forEach(([name, value]) => query.set(name, value));
	const search = query.toString();
	return search === '' ? url.pathname : `${url.pathname}?${search}`;
}
