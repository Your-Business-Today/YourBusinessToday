import { redirect } from '@sveltejs/kit';
import { destinationAfterSignIn } from '$lib/server/auth/destinationAfterSignIn';
import { readEmailLink, type EmailLink } from '$lib/server/auth/emailLink';
import { destinationAfterSpentLink, spentLinkSignInPath } from '$lib/server/auth/spentEmailLink';
import type { Actions, PageServerLoad } from './$types';

const seeOther = 303;

/**
 * Opening the link only shows the Continue button. Mail scanners open every link in an email before
 * its person does, and a one-time link they open is spent; they do not press buttons.
 */
export const load: PageServerLoad = async ({ url }) => {
	const link = readEmailLink((field) => url.searchParams.get(field));
	if (link === null) redirect(seeOther, spentLinkSignInPath);
	return { link };
};

export const actions: Actions = {
	confirm: async ({ locals, request }) => {
		const formData = await request.formData();
		const link = readEmailLink((field) => formData.get(field)?.toString() ?? null);
		if (link === null) redirect(seeOther, spentLinkSignInPath);
		redirect(seeOther, await destinationAfterOpening(locals, link));
	}
};

async function destinationAfterOpening(locals: App.Locals, link: EmailLink): Promise<string> {
	const { auth } = locals.supabase;
	const { error } = await auth.verifyOtp({ token_hash: link.tokenHash, type: link.linkType });
	if (error !== null) return destinationAfterSpentLink(locals, link.next);
	return destinationAfterSignIn(locals, link.next);
}
