import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { searchAskedFor } from '$lib/legacyArchives/jbb/requests/requestSearch';
import { inStatus, registerHrefOf, registerTilesOf, statusAskedFor, statusChipsOf } from '$lib/legacyArchives/jbb/variations/variationRegister';
import { matchesSearch, searchNoteOf } from '$lib/legacyArchives/jbb/variations/variationSearch';
import { readVariationsOfProject } from './archivedVariationsReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

/** What a project's variations register shows for the stage and search its address asks for. */
export async function loadVariationRegister(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string, url: URL) {
	if (archive === null) error(notFound, noSuchProject);
	const ofProject = await readVariationsOfProject(supabase, archive, projectId);
	if (ofProject === null) error(notFound, noSuchProject);
	const { project, variations } = ofProject;
	const status = statusAskedFor(url);
	const search = searchAskedFor(url);
	const matches = variations.filter((variation) => matchesSearch(variation, search));
	const registerHref = registerHrefOf(projectId);
	return {
		project,
		registerHref,
		tiles: registerTilesOf(variations),
		status,
		search,
		statusChips: statusChipsOf(registerHref, search, matches),
		searchNote: search === '' ? '' : searchNoteOf(search, matches.length),
		variations: inStatus(matches, status)
	};
}

/** The register as its page reads it. */
export type VariationRegisterPage = Awaited<ReturnType<typeof loadVariationRegister>>;
