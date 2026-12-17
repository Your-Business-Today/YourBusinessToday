import { fail, redirect } from '@sveltejs/kit';
import { openingFields, openYourBusinessPath, validateOpening } from '$lib/data/selfDeclaredBusiness/openingRules';
import { selfConnectedFirstTermsVersion } from '$lib/data/selfDeclaredBusiness/selfConnectedFirstTerms';
import { requireUser } from '$lib/server/auth/requireUser';
import { companiesMatching } from '$lib/server/selfDeclaredBusiness/companySearch';
import { openSelfDeclaredBusiness } from '$lib/server/selfDeclaredBusiness/openSelfDeclaredBusiness';
import { heldAccountHomeOf } from '$lib/server/selfDeclaredBusiness/pathsOpenToHeldAccounts';
import { returnPathField } from '$lib/data/returnPathField';
import { isLocalPath } from '$lib/server/auth/localDestination';
import type { Actions, PageServerLoad } from './$types';

const seeOther = 303;
const badRequest = 400;
const signInThenOpening = `/account/sign-in?next=${encodeURIComponent(openYourBusinessPath)}`;
const alreadyLetIn = 'Your login is already let in to Your Business Today, so it opens no business of its own here.';

function givenValues(formData: FormData): Record<string, string> {
	return Object.fromEntries([...formData.entries()].map(([key, value]) => [key, String(value)]));
}

function sendHeldAccountHome(heldOrganisationId: string | null): void {
	if (heldOrganisationId === null) return;
	const businessHome = heldAccountHomeOf(heldOrganisationId);
	redirect(seeOther, businessHome);
}

export const load: PageServerLoad = async ({ locals, url }) => {
	const { user } = await locals.safeGetSession();
	if (user === null) redirect(seeOther, signInThenOpening);
	sendHeldAccountHome(locals.heldOrganisationId ?? null);
	const companyQuery = url.searchParams.get(openingFields.companyQuery) ?? '';
	return {
		companyQuery,
		companies: await companiesMatching(companyQuery),
		returnPath: url.searchParams.get(returnPathField) ?? '',
		termsVersion: selfConnectedFirstTermsVersion
	};
};

export const actions: Actions = {
	open: async ({ locals, request }) => {
		const user = await requireUser(locals);
		if (locals.isAwaitingAccess !== true) return fail(badRequest, { message: alreadyLetIn, given: {} });
		const given = givenValues(await request.formData());
		const opening = validateOpening(given);
		if (typeof opening === 'string') return fail(badRequest, { message: opening, given });
		const opened = await openSelfDeclaredBusiness(user.id, opening);
		if ('refusal' in opened) return fail(badRequest, { message: opened.refusal, given });
		const returnPath = given[returnPathField] ?? '';
		redirect(seeOther, isLocalPath(returnPath) ? returnPath : heldAccountHomeOf(opened.organisationId));
	}
};
