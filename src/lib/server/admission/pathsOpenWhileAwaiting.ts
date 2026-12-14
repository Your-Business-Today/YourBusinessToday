import { secondStepPath } from '$lib/data/secondStep/secondStepRules';

/** The contact page, signing in and out with the second step, and the legal pages: all an account waiting to be let in may reach. */
export const awaitingAccessPage = '/contact';

const openPaths = new Set([
	awaitingAccessPage,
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
