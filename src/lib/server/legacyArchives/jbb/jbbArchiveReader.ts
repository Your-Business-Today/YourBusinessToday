import { error, redirect } from '@sveltejs/kit';
import { getProject } from '$lib/server/projects/getProject';
import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
import { isFinished, type LegacyArchive } from '../legacyArchiveRecord';
import { readArchivesOnProject } from '../supabaseArchiveReading';
import type { User } from '@supabase/supabase-js';

const seeOther = 303;
const forbidden = 403;
const signInPath = '/account/sign-in';

export const refusalForOthers = `The archive is read by the people on the ${jbbArchiveSite.projectName} project in Your Business Today.`;

/**
 * The person reading the archive: someone signed out is sent to sign in and brought back to the page they asked
 * for, and someone signed in who is not on the archive's project is refused, since row level security shows them
 * neither the project nor anything it keeps.
 */
export async function requireJbbArchiveReader(locals: App.Locals, url: URL): Promise<User> {
	const { user } = await locals.safeGetSession();
	if (user === null) sendToSignIn(url);
	const project = await getProject(locals.supabase, jbbArchiveSite.projectId);
	if (project === null) error(forbidden, refusalForOthers);
	return user;
}

/** The archive the old portal's pages are read from: the newest finished export kept on the project, else the newest begun, else none yet. */
export async function readJbbArchive(locals: App.Locals): Promise<LegacyArchive | null> {
	const archives = await readArchivesOnProject(locals.supabase, jbbArchiveSite.projectId);
	return archives.find(isFinished) ?? archives[0] ?? null;
}

function sendToSignIn(url: URL): never {
	redirect(seeOther, signInPageReturningTo(url));
}

function signInPageReturningTo(url: URL): string {
	const query = new URLSearchParams({ next: `${url.pathname}${url.search}` });
	return `${signInPath}?${query}`;
}
