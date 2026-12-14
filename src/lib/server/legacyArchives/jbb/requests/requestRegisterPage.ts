import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import {
	registerHrefOf,
	registerSummaryOf,
	registerTabsOf,
	registerWords,
	requestsOfRegister,
	type RequestRegister
} from '$lib/legacyArchives/jbb/requests/requestRegister';
import { searchAskedFor, searchNoteOf } from '$lib/legacyArchives/jbb/requests/requestSearch';
import { requestsInView, statusTabsOf, statusViewAskedFor } from '$lib/legacyArchives/jbb/requests/requestStatusViews';
import { readRequestsOfProject } from './archivedRequestsReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

/** What one of a project's request registers shows for the view and search its address asks for. */
export async function loadRequestRegister(
	supabase: SupabaseClient,
	archive: LegacyArchive | null,
	projectId: string,
	url: URL,
	register: RequestRegister
) {
	if (archive === null) error(notFound, noSuchProject);
	const ofProject = await readRequestsOfProject(supabase, archive, projectId);
	if (ofProject === null) error(notFound, noSuchProject);
	const { project, requests } = ofProject;
	const view = statusViewAskedFor(url);
	const search = searchAskedFor(url);
	const inView = requestsInView(requestsOfRegister(requests, register), view, search);
	const registerHref = registerHrefOf(projectId, register);
	return {
		project,
		register,
		words: registerWords[register],
		registerHref,
		summary: registerSummaryOf(requests),
		registerTabs: registerTabsOf(projectId, requests),
		view,
		search,
		statusTabs: statusTabsOf(registerHref, search, inView.counts),
		searchNote: search === '' ? '' : searchNoteOf(search, inView.matchCount, inView.hiddenCount),
		requests: inView.shown
	};
}

/** The register as its page reads it. */
export type RequestRegisterPage = Awaited<ReturnType<typeof loadRequestRegister>>;
