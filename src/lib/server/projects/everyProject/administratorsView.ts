import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { getUnjoinedProjects, type UnjoinedProject } from './getUnjoinedProjects';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { AddMeAsker } from './addMeToProject';

/** The signed-in person as add me knows them: whether they are an administrator is read from their own profile. */
export async function addMeAskerFor(locals: App.Locals, accountId: string): Promise<AddMeAsker> {
	const profileFlags = await getProfileFlags(locals.supabase);
	return { accountId, isAdmin: profileFlags.isAdmin };
}

/** The projects page's list of projects the person is not on: every one for an administrator, none for anyone else. */
export async function unjoinedProjectsFor(locals: App.Locals, accountId: string): Promise<UnjoinedProject[]> {
	const asker = await addMeAskerFor(locals, accountId);
	if (!asker.isAdmin) return [];
	return getUnjoinedProjects(supabaseServiceClient(), accountId);
}
