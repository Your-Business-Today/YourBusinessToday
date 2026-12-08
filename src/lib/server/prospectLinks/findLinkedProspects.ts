import type { SupabaseClient } from '@supabase/supabase-js';
import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { keepFirmDirectors, readFirmsAwaitingDirectors } from './keepFirmDirectors';
import { readLinkGroups } from './readLinkGroups';
import { skipRedFlaggedFirm } from './skipRedFlaggedFirm';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import type { LinkGroups } from '$lib/data/prospectLinks/linkGroups';
import type { LinkSearch, NamedGroup } from '$lib/data/prospectLinks/describeLinkSearch';

/**
 * Reads the directors and filings of the next picked firms not read yet from Companies House, so firms sharing a
 * director are linked and firms with red flags are skipped, then answers every group of linked firms as it now stands.
 */
export async function findLinkedProspects(supabase: SupabaseClient, readBy: string): Promise<LinkSearch> {
	const isReadable = isCompaniesHouseConfigured();
	const { companyNumbers, countWaiting } = await readFirmsAwaitingDirectors(supabase);
	const toRead = isReadable ? companyNumbers : [];
	let countRead = 0;
	let countSkippedForRedFlags = 0;
	for (const companyNumber of toRead) {
		const isRead = await keepFirmDirectors(supabase, companyNumber);
		if (!isRead) continue;
		countRead += 1;
		const isSkipped = await skipRedFlaggedFirm(supabase, companyNumber, readBy);
		countSkippedForRedFlags += isSkipped ? 1 : 0;
	}
	const groups = await namedGroups(supabase, await readLinkGroups(supabase));
	return { isCompaniesHouseReadable: isReadable, countRead, countSkippedForRedFlags, countStillToRead: countWaiting - countRead, groups };
}

async function namedGroups(supabase: SupabaseClient, groups: LinkGroups): Promise<NamedGroup[]> {
	const leaders = [...groups.entries()].filter(([companyNumber, others]) => others.every((other) => companyNumber < other));
	const companies = await readRegisterCompaniesByNumber(supabase, [...groups.keys()]);
	return leaders.map(([companyNumber, others]) => [companyNumber, ...others].map((member) => ({ companyNumber: member, name: companies.get(member)?.name ?? member })));
}
