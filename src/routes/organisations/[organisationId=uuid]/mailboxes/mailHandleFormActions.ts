import { fail } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { changeMailHandle, chooseMailHandle } from '$lib/server/mailHandles/chooseMailHandle';
import { notAnOrganisationManager } from '$lib/server/mcp/organisationAccess';
import type { RequestEvent } from './$types';

const forbidden = 403;
const badRequest = 400;

async function actOnHandle({ locals, params, request }: RequestEvent, isChange: boolean) {
	const { user, organisation, canManage, isStaff } = await requireOrganisationAccess(locals, params.organisationId);
	if (!canManage) return fail(forbidden, { message: notAnOrganisationManager });
	const formData = await request.formData();
	const given = formData.get('handle');
	const actor = { organisationId: organisation.id, accountId: user.id };
	const done = isChange ? await changeMailHandle(locals.supabase, { ...actor, isStaff }, given) : await chooseMailHandle(locals.supabase, actor, given);
	if ('refusal' in done) return fail(badRequest, { message: done.refusal });
	return { message: `${organisation.name}'s address is ${done.address}.` };
}

/** The Mailboxes page's two presses on the handle: a manager chooses it once, and staff change it. */
export const mailHandleFormActions = {
	chooseMailHandle: async (event: RequestEvent) => actOnHandle(event, false),
	changeMailHandle: async (event: RequestEvent) => actOnHandle(event, true)
};
