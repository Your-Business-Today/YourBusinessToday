import { destinationAfterSignIn } from './destinationAfterSignIn';

/** The query parameter that tells the sign-in page an emailed link could not be used. */
export const spentLinkParameter = 'link';
export const spentLinkValue = 'spent';

export const spentLinkSignInPath = `/account/sign-in?${spentLinkParameter}=${spentLinkValue}`;

/**
 * Where a link that has expired or been used takes its person. Still signed in, they go where the
 * link was going, the set-password page for a reset, which the terms do not stand in front of.
 * Signed out, they go to sign in, told why, where they can ask for a new link.
 */
export async function destinationAfterSpentLink(
	locals: App.Locals,
	requestedDestination: string | null
): Promise<string> {
	const { user } = await locals.safeGetSession();
	if (user === null) return spentLinkSignInPath;
	return destinationAfterSignIn(locals, requestedDestination);
}
