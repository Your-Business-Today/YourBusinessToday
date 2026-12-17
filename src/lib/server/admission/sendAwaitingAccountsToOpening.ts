import { redirect } from '@sveltejs/kit';
import { returnPathField } from '$lib/server/termsAcceptance/termsReturnPath';
import { isAdmitted } from './isAdmitted';
import { awaitingAccessPage, isOpenWhileAwaitingAccess } from './pathsOpenWhileAwaiting';

const seeOther = 303;

/**
 * A signed-in account not yet let in reaches opening its own business and little else: every other page and form
 * sends it there, carrying the page it asked for, such as the connector's sign-in, so it carries on once it has opened.
 */
export async function sendAwaitingAccountsToOpening(locals: App.Locals, url: URL): Promise<void> {
	const { user } = await locals.safeGetSession();
	if (user === null) return;
	const isLetIn = await isAdmitted(locals.supabase, { accountId: user.id, createdAt: user.created_at });
	locals.isAwaitingAccess = !isLetIn;
	if (isLetIn || isOpenWhileAwaitingAccess(url.pathname)) return;
	redirect(seeOther, openingPageFor(url));
}

function openingPageFor(url: URL): string {
	const query = new URLSearchParams({ [returnPathField]: `${url.pathname}${url.search}` });
	return `${awaitingAccessPage}?${query}`;
}
