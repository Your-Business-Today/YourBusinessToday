import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { getPeopleOnProject } from '$lib/server/members/getPeopleOnProject';
import type { ProjectPerson } from '$lib/server/members/projectPersonRecord';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { TeamWorkItem } from '$lib/data/organisationTeamWork';

/**
 * The people the Tasks page names on each product its items sit on: everyone on the product, or, for the organisation's own
 * documents, the people asked for their input on them.
 */
export async function getPeopleByPlace(
	supabase: SupabaseClient,
	items: TeamWorkItem[],
	productIds: string[]
): Promise<Record<string, ProjectPerson[]>> {
	const placeIds = [...new Set(items.map((item) => item.productId))];
	const productPlaceIds = placeIds.filter((placeId) => productIds.includes(placeId));
	const organisationItems = items.filter((item) => !productIds.includes(item.productId));
	const [peopleLists, askedAccounts] = await Promise.all([
		Promise.all(productPlaceIds.map((productId) => getPeopleOnProject(supabase, productId))),
		getAccountsById(supabase, organisationItems.flatMap((item) => item.assigneeIds))
	]);
	const asked = askedAccounts.map((account) => ({ ...account, isOwner: false, viaOrganisation: '' }));
	const productEntries = productPlaceIds.map((productId, index) => [productId, peopleLists[index]] as const);
	const organisationEntries = [...new Set(organisationItems.map((item) => item.productId))].map((placeId) => [placeId, asked] as const);
	return Object.fromEntries([...productEntries, ...organisationEntries]);
}
