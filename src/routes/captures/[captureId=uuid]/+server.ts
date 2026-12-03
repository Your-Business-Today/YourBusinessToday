import { error, redirect } from '@sveltejs/kit';
import { findCapture } from '$lib/server/captures/getCaptures';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { clickThroughLifetimeSeconds, signAttachmentLink } from '$lib/server/projects/signAttachmentLink';
import { attachmentLinkKinds } from '$lib/data/attachmentLinkKind';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals, params }) => {
	await requireStaff(locals);
	const capture = await findCapture(locals.supabase, params.captureId);
	if (capture === null) error(404, 'That screenshot could not be found');
	const signedLink = await signAttachmentLink(locals.supabase, capture, attachmentLinkKinds.open, clickThroughLifetimeSeconds);
	redirect(303, signedLink);
};
