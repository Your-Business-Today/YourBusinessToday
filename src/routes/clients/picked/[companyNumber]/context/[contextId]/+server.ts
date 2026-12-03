import { error, redirect } from '@sveltejs/kit';
import { attachmentLinkKinds } from '$lib/data/attachmentLinkKind';
import { clickThroughLifetimeSeconds, signAttachmentLink } from '$lib/server/projects/signAttachmentLink';
import { isUuid } from '$lib/data/isUuid';
import { findContextFile } from '$lib/server/prospectContext/contextWriter';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestHandler } from './$types';

const notFound = 404;
const seeOther = 303;

/** Opens a file added to a firm, through a link signed for a minute. Staff only. */
export const GET: RequestHandler = async ({ locals, params }) => {
	await requireStaff(locals);
	const isContextId = isUuid(params.contextId);
	const file = isContextId ? await findContextFile(locals.supabase, params.companyNumber, params.contextId) : null;
	if (file === null) error(notFound, 'That file could not be found');
	redirect(seeOther, await signAttachmentLink(locals.supabase, file, attachmentLinkKinds.open, clickThroughLifetimeSeconds));
};
