import type { ArchivedFirm } from './archivedFirm';
import type { FirmStandings } from './firmStandings';

/** What the directory's address narrows the companies to: words, a type and a compliance chip. */
export type DirectoryFilters = { search: string; category: string; standing: string };

export const DirectoryQuery = { search: 'search', category: 'type', standing: 'compliance', group: 'group' } as const;

export const everyStanding = 'all';
export const belowCoverStanding = 'belowCover';

/** The filters an address asks for; none asked for reads the whole directory. */
export function directoryFiltersOf(url: URL): DirectoryFilters {
	const { searchParams } = url;
	return {
		search: (searchParams.get(DirectoryQuery.search) ?? '').trim(),
		category: searchParams.get(DirectoryQuery.category) ?? '',
		standing: searchParams.get(DirectoryQuery.standing) ?? everyStanding
	};
}

/** Whether anything narrows the list, which turns its count into "12 of 118". */
export function isNarrowed(filters: DirectoryFilters): boolean {
	return filters.search !== '' || filters.category !== '' || filters.standing !== everyStanding;
}

/** The directory proper: every firm but the tender-only prospects, A–Z. */
export function directoryFirmsOf(firms: ArchivedFirm[]): ArchivedFirm[] {
	return firms.filter((firm) => !firm.isProspect).sort((one, other) => one.name.localeCompare(other.name));
}

/** The firms that pass the search, the type and the compliance chip. */
export function firmsMatching(firms: ArchivedFirm[], filters: DirectoryFilters, standings: FirmStandings): ArchivedFirm[] {
	return firms
		.filter((firm) => filters.category === '' || firm.category === filters.category)
		.filter((firm) => passesStanding(firm, filters.standing, standings))
		.filter((firm) => matchesSearch(firm, filters.search.toLowerCase()));
}

/** Whether a firm passes a compliance chip: its standing, or the cover it recorded under £5m. */
export function passesStanding(firm: ArchivedFirm, standing: string, standings: FirmStandings): boolean {
	if (standing === everyStanding) return true;
	if (standing === belowCoverStanding) return standings.isBelowPublicLiability(firm.firmId);
	return standings.standingOf(firm.firmId) === standing;
}

function matchesSearch(firm: ArchivedFirm, words: string): boolean {
	if (words === '') return true;
	const searched = [firm.name, ...firm.trades, firm.contactName, firm.contactEmail, firm.location];
	return searched.some((text) => text.toLowerCase().includes(words));
}

/** The count beside the filters: "118 companies", or "12 of 118 companies" while narrowed. */
export function directoryCountOf(shownCount: number, totalCount: number, filters: DirectoryFilters): string {
	const noun = totalCount === 1 ? 'company' : 'companies';
	if (!isNarrowed(filters)) return `${totalCount} ${noun}`;
	return `${shownCount} of ${totalCount} ${noun}`;
}
