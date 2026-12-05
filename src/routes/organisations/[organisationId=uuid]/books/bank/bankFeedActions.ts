import { error, fail } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { forgetBankFeed } from '$lib/server/books/bankFeeds/bankFeeds';
import { connectStarling } from '$lib/server/books/bankFeeds/connectStarling';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions } from './$types';

export const onlyManagersConnectTheBank = 'Only someone who manages the organisation connects or disconnects its bank.';

const failedStatus = 400;

/** The person may manage this organisation's books; anyone else is refused before the token is read. */
async function requireBooksManager({ locals, params }: Pick<RequestEvent, 'locals' | 'params'>) {
	const organisationId = params.organisationId ?? '';
	const { user, canManage } = await requireOrganisationModule(locals, organisationId, 'books');
	if (!canManage) error(403, onlyManagersConnectTheBank);
	return { organisationId, accountId: user.id };
}

/** The token is read from the form, checked with Starling and kept in Vault; it is never sent back to the page. */
export const bankFeedActions = {
	connectStarling: async ({ locals, params, request }) => {
		const manager = await requireBooksManager({ locals, params });
		const formData = await request.formData();
		const connecting = { organisationId: manager.organisationId, connectedBy: manager.accountId, token: formData.get('token') };
		const connected = await connectStarling(supabaseServiceClient(), connecting);
		if (typeof connected === 'string') return fail(failedStatus, { message: connected });
		return { feedMessage: `Starling is connected to ${connected.accountName}. The statement comes in every night before 07:00.` };
	},
	disconnectStarling: async ({ locals, params }) => {
		const { organisationId } = await requireBooksManager({ locals, params });
		await forgetBankFeed(supabaseServiceClient(), organisationId);
		return { feedMessage: 'Starling is disconnected and its token deleted. The lines already brought in stay in the books.' };
	}
} satisfies Actions;
