import type { SupabaseClient } from '@supabase/supabase-js';
import { directoryCountOf, directoryFiltersOf, directoryFirmsOf, firmsMatching } from '$lib/legacyArchives/jbb/directory/directoryFilters';
import { companiesGroup, directoryGroupOf, groupTabsOf, standingTabsOf, type DirectoryGroup } from '$lib/legacyArchives/jbb/directory/directoryChips';
import { PartyKinds, type PartyKind } from '$lib/legacyArchives/jbb/directory/archivedParty';
import { readFirmsIn, readFirmStandingsIn } from './firmsReader';
import { readPartiesIn } from './partiesReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The directory at its group: the companies with their search, type and compliance chips, or the clients or architects. */
export async function loadDirectory(supabase: SupabaseClient, archive: LegacyArchive | null, url: URL) {
	const group = directoryGroupOf(url);
	const groups = { tabs: groupTabsOf(url), selectedKey: group };
	if (archive === null) return { group, groups, companies: null, parties: null };
	if (group === companiesGroup) return { group, groups, companies: await readCompanies(supabase, archive, url), parties: null };
	return { group, groups, companies: null, parties: await readPartiesOfGroup(supabase, archive, group as Exclude<DirectoryGroup, typeof companiesGroup>) };
}

async function readCompanies(supabase: SupabaseClient, archive: LegacyArchive, url: URL) {
	const [firms, standings] = await Promise.all([readFirmsIn(supabase, archive), readFirmStandingsIn(supabase, archive)]);
	const filters = directoryFiltersOf(url);
	const directory = directoryFirmsOf(firms);
	const shown = firmsMatching(directory, filters, standings);
	return {
		filters,
		standingTabs: standingTabsOf(url, directory, standings),
		countText: directoryCountOf(shown.length, directory.length, filters),
		rows: shown.map((firm) => ({ firm, standing: standings.standingOf(firm.firmId) }))
	};
}

const partyKindsOfGroups: Record<Exclude<DirectoryGroup, typeof companiesGroup>, PartyKind> = {
	clients: PartyKinds.client,
	architects: PartyKinds.architect
};

function readPartiesOfGroup(supabase: SupabaseClient, archive: LegacyArchive, group: Exclude<DirectoryGroup, typeof companiesGroup>) {
	return readPartiesIn(supabase, archive, partyKindsOfGroups[group]);
}

/** The directory page as it reads it. */
export type DirectoryPage = Awaited<ReturnType<typeof loadDirectory>>;
