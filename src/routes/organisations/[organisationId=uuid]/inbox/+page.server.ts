import { error } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { notOnTheCompanyMail, readsCompanyMail } from '$lib/data/companyMail/companyMailAccess';
import { inboxPageSize } from '$lib/data/companyMail/companyInbox';
import { isMoment } from '$lib/data/moments';
import { findCompanyInbox } from '$lib/server/companyMail/companyInboxRecord';
import { readMailHandle } from '$lib/server/mailHandles/mailHandleRecord';
import type { PageServerLoad } from './$types';

const badRequest = 400;
const forbidden = 403;
const beforeParameter = 'before';

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const { organisation, visitor } = await requireOrganisationAccess(locals, params.organisationId);
	if (!readsCompanyMail(visitor, organisation.id)) error(forbidden, notOnTheCompanyMail);
	const before = url.searchParams.get(beforeParameter);
	if (before !== null && !isMoment(before)) error(badRequest, `${beforeParameter} must be a moment, such as 2026-12-17T09:00:00Z`);
	const [emails, mailHandle] = await Promise.all([findCompanyInbox(locals.supabase, organisation.id, before), readMailHandle(locals.supabase, organisation.id)]);
	const isFullPage = emails.length === inboxPageSize;
	const olderPageStart = isFullPage ? (emails.at(-1)?.receivedAt ?? null) : null;
	return { organisation, emails, mailHandle, olderPageStart, isFirstPage: before === null };
};
