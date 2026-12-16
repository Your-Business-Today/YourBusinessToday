import { fail } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { listOrganisationMailboxes } from '$lib/server/organisationMailboxes/organisationMailboxes';
import { nameMailbox } from '$lib/server/organisationMailboxes/nameMailbox';
import { notAnOrganisationManager } from '$lib/server/mcp/organisationAccess';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const { organisation, canManage } = await requireOrganisationAccess(locals, params.organisationId);
	const mailboxes = await listOrganisationMailboxes(locals.supabase, organisation.id);
	return { organisation, mailboxes, canManage };
};

export const actions = {
	nameMailbox: async ({ locals, params, request }) => {
		const { user, organisation, canManage } = await requireOrganisationAccess(locals, params.organisationId);
		if (!canManage) return fail(403, { message: notAnOrganisationManager });
		const formData = await request.formData();
		const named = await nameMailbox(locals.supabase, organisation.id, formData.get('mailbox'), user.id);
		if ('refusal' in named) return fail(400, { message: named.refusal });
		return {};
	}
} satisfies Actions;
