import { secondStepPath } from '$lib/data/secondStep/secondStepRules';
import { connectYourClaudePath } from '$lib/data/connectYourClaude';
import { discoveryCallPath } from '$lib/data/discoveryCall';
import { openYourBusinessPath } from '$lib/data/selfDeclaredBusiness/openingRules';

/** Where an account nobody has let in yet is sent: it opens its own business there, or books a call instead. */
export const awaitingAccessPage = openYourBusinessPath;

/** Opening its own business, the contact page, signing in and out with the second step, and the legal pages: all an account waiting to be let in may reach. */
const openPaths = new Set([
	awaitingAccessPage,
	discoveryCallPath,
	connectYourClaudePath,
	'/account',
	'/account/sign-in',
	secondStepPath,
	'/account/set-password',
	'/privacy',
	'/terms',
]);
const openPrefixes = ['/auth/'];

export function isOpenWhileAwaitingAccess(pathname: string): boolean {
	if (openPaths.has(pathname)) return true;
	return openPrefixes.some((prefix) => pathname.startsWith(prefix));
}
