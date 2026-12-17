import { redirect } from '@sveltejs/kit';
import { heldOrganisationOf } from './selfDeclaredBusinessRecord';
import { heldAccountHomeOf, isOpenToHeldAccount } from './pathsOpenToHeldAccounts';

const seeOther = 303;

/**
 * An account that opened its own business and is not yet linked by staff reaches that business's brain, domain and
 * workflow map and nothing else of the site: every other page sends it to its brain.
 */
export async function keepHeldAccountsToTheirBusiness(locals: App.Locals, url: URL): Promise<void> {
	if (locals.isAwaitingAccess === true) return;
	const { user } = await locals.safeGetSession();
	if (user === null) return;
	const organisationId = await heldOrganisationOf(locals.supabase, user.id);
	locals.heldOrganisationId = organisationId;
	if (organisationId === null || isOpenToHeldAccount(url.pathname, organisationId)) return;
	redirect(seeOther, heldAccountHomeOf(organisationId));
}
