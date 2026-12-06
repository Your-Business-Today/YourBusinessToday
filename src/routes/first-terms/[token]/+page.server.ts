import { error, fail } from '@sveltejs/kit';
import { validateFirstTermsAcceptance } from '$lib/data/leadFirstTerms/firstTermsAcceptanceRules';
import { firstTermsVersionChanged } from '$lib/data/leadFirstTerms/firstTermsVersion';
import { acceptFirstTerms } from '$lib/server/leadFirstTerms/acceptFirstTerms';
import { readFirstTermsPage } from '$lib/server/leadFirstTerms/firstTermsPage';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const noSuchLink = 'This link does not open any terms: it may have been copied only in part.';
const badRequest = 400;
const conflict = 409;

function givenValues(formData: FormData): Record<string, string> {
	return Object.fromEntries([...formData.entries()].map(([key, value]) => [key, String(value)]));
}

export const load: PageServerLoad = async ({ params }) => {
	const view = await readFirstTermsPage(supabaseServiceClient(), params.token);
	if (view === null) error(404, noSuchLink);
	const { companyName, termsVersion, isVersionInForce, acceptance } = view;
	return { companyName, termsVersion, isVersionInForce, acceptance };
};

export const actions: Actions = {
	accept: async ({ params, request }) => {
		const serviceSupabase = supabaseServiceClient();
		const view = await readFirstTermsPage(serviceSupabase, params.token);
		if (view === null) error(404, noSuchLink);
		if (view.acceptance !== null) return { acceptance: view.acceptance };
		if (!view.isVersionInForce) return fail(conflict, { message: firstTermsVersionChanged, given: {} });
		const given = givenValues(await request.formData());
		const acceptance = validateFirstTermsAcceptance(given);
		if (typeof acceptance === 'string') return fail(badRequest, { message: acceptance, given });
		await acceptFirstTerms(serviceSupabase, view.link.id, acceptance);
		const accepted = await readFirstTermsPage(serviceSupabase, params.token);
		return { acceptance: accepted?.acceptance ?? null };
	}
};
