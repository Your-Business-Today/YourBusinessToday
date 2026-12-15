import { redirect } from '@sveltejs/kit';
import { getPortalProjects } from '$lib/server/portal/getPortalProjects';
import { portalSignInPath } from '$lib/portal/portalPaths';
import { readSavingsOfClient } from '$lib/server/portal/leadView/readSavingsOfClient';
import { requirePortalVisitor } from '$lib/server/portal/requirePortalVisitor';
import { findPortalNewsOrganisation } from '$lib/server/portal/requirePortalNews';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const seeOther = 303;

export const load: PageServerLoad = async ({ locals }) => {
	const visitor = await requirePortalVisitor(locals);
	const [projects, newsOrganisationId, savings] = await Promise.all([
		getPortalProjects(locals.supabase, visitor.clientId),
		findPortalNewsOrganisation(supabaseServiceClient(), visitor.clientId),
		readSavingsOfClient(visitor.clientId)
	]);
	return { visitor, projects, hasNews: newsOrganisationId !== null, hasSavings: savings !== null };
};

export const actions: Actions = {
	signOut: async ({ locals }) => {
		const { auth } = locals.supabase;
		await auth.signOut();
		redirect(seeOther, portalSignInPath);
	}
};
