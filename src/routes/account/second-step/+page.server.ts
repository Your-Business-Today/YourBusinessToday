import { redirect } from '@sveltejs/kit';
import { destinationAfterSignIn } from '$lib/server/auth/destinationAfterSignIn';
import { requireUser } from '$lib/server/auth/requireUser';
import { secondStepActions } from './secondStepActions';
import type { Actions, PageServerLoad } from './$types';

const seeOther = 303;

/** Setting up a second step when the person has none, or giving it when this sign-in has not yet. */
export const load: PageServerLoad = async ({ locals, url }) => {
	await requireUser(locals);
	const standing = await locals.readSecondStep();
	const next = url.searchParams.get('next') ?? '';
	const hasGivenIt = standing.method !== null && standing.isPassed;
	if (hasGivenIt) {
		const destination = await destinationAfterSignIn(locals, next);
		redirect(seeOther, destination);
	}
	return { method: standing.method, mustSetUp: standing.mustSetUp, emailAddress: standing.emailAddress, next };
};

export const actions: Actions = secondStepActions;
