import { fail } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { listOrganisationMailboxes } from '$lib/server/organisationMailboxes/organisationMailboxes';
import { nameMailbox } from '$lib/server/organisationMailboxes/nameMailbox';
import { readMailHandle } from '$lib/server/mailHandles/mailHandleRecord';
import { findCompanySendingToday } from '$lib/server/companyMail/sending/companySendingToday';
import { notAnOrganisationManager } from '$lib/server/mcp/organisationAccess';
import { mailHandleFormActions } from './mailHandleFormActions';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const { organisation, canManage, isStaff } = await requireOrganisationAccess(locals, params.organisationId);
	const { supabase } = locals;
	const [mailboxes, mailHandle, sendingToday] = await Promise.all([
		listOrganisationMailboxes(supabase, organisation.id),
		readMailHandle(supabase, organisation.id),
		findCompanySendingToday(supabase, organisation.id)
	]);
	return { organisation, mailboxes, mailHandle, sendingToday, canManage, isStaff };
};

export const actions = {
	nameMailbox: async ({ locals, params, request }) => {
		const { user, organisation, canManage } = await requireOrganisationAccess(locals, params.organisationId);
		if (!canManage) return fail(403, { message: notAnOrganisationManager });
		const formData = await request.formData();
		const named = await nameMailbox(locals.supabase, organisation.id, formData.get('mailbox'), user.id);
		if ('refusal' in named) return fail(400, { message: named.refusal });
		return {};
	},
	...mailHandleFormActions
} satisfies Actions;
