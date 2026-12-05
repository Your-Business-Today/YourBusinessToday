import type { SupabaseClient } from '@supabase/supabase-js';
import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { keepFirmDirectors, readFirmsAwaitingDirectors } from './keepFirmDirectors';
import { readLinkGroups } from './readLinkGroups';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import type { LinkGroups } from '$lib/data/prospectLinks/linkGroups';
import type { LinkSearch, NamedGroup } from '$lib/data/prospectLinks/describeLinkSearch';

/**
 * Reads the directors of the next picked firms not read yet from Companies House, so firms sharing one are linked,
 * then answers every group of linked firms as it now stands and how many firms are still to read.
 */
export async function findLinkedProspects(supabase: SupabaseClient): Promise<LinkSearch> {
	const isReadable = isCompaniesHouseConfigured();
	const { companyNumbers, countWaiting } = await readFirmsAwaitingDirectors(supabase);
	const toRead = isReadable ? companyNumbers : [];
	let countRead = 0;
	for (const companyNumber of toRead) countRead += (await keepFirmDirectors(supabase, companyNumber)) ? 1 : 0;
	const groups = await namedGroups(supabase, await readLinkGroups(supabase));
	return { isCompaniesHouseReadable: isReadable, countRead, countStillToRead: countWaiting - countRead, groups };
}

async function namedGroups(supabase: SupabaseClient, groups: LinkGroups): Promise<NamedGroup[]> {
	const leaders = [...groups.entries()].filter(([companyNumber, others]) => others.every((other) => companyNumber < other));
	const companies = await readRegisterCompaniesByNumber(supabase, [...groups.keys()]);
	return leaders.map(([companyNumber, others]) => [companyNumber, ...others].map((member) => ({ companyNumber: member, name: companies.get(member)?.name ?? member })));
}
