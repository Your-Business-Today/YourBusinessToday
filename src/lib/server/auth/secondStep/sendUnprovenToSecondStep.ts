import { redirect } from '@sveltejs/kit';
import { secondStepPath } from '$lib/data/secondStep/secondStepRules';

const seeOther = 303;
const openPrefixes = [secondStepPath, '/auth/'];

/**
 * A signed-in session that has a second step and has not given it reaches the second-step page and nothing else, so
 * a password alone, or a Google sign-in alone, opens no signed-in page, form or connector login. It returns there
 * afterwards.
 */
export async function sendUnprovenToSecondStep(locals: App.Locals, url: URL): Promise<void> {
	if (isOpenBeforeSecondStep(url.pathname)) return;
	const standing = await locals.readSecondStep();
	if (standing.isPassed) return;
	redirect(seeOther, secondStepPageReturningTo(url));
}

export function isOpenBeforeSecondStep(pathname: string): boolean {
	return openPrefixes.some((prefix) => pathname.startsWith(prefix));
}

function secondStepPageReturningTo(url: URL): string {
	return `${secondStepPath}?next=${encodeURIComponent(`${url.pathname}${url.search}`)}`;
}
