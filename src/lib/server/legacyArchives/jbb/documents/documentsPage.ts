import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { folderCountsOf, registerSectionsOf } from '$lib/legacyArchives/jbb/documents/documentFolders';
import { approvedSwitchHrefOf, documentRowOf } from '$lib/legacyArchives/jbb/documents/documentRows';
import { readProjectDocuments } from './projectDocumentsReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

/** A project's document register: every folder with the documents filed in it, each with its revisions summed up. */
export async function loadDocuments(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string, isApprovedOnly: boolean) {
	if (archive === null) error(notFound, noSuchProject);
	const { projectFields, folders, documents, revisions } = await readProjectDocuments(supabase, archive, projectId);
	if (projectFields === undefined) error(notFound, noSuchProject);
	const shown = isApprovedOnly ? documents.filter((document) => document.approvedText !== null) : documents;
	const sections = registerSectionsOf(folders, shown).map(({ documents: filed, ...section }) => ({ ...section, rows: filed.map(documentRowOf) }));
	return {
		project: archivedProjectOf(projectFields),
		documentCount: documents.length,
		folderCounts: folderCountsOf(folders),
		ambiguousCount: revisions.filter((revision) => revision.isAmbiguous).length,
		isApprovedOnly,
		approvedSwitchHref: approvedSwitchHrefOf(projectId, isApprovedOnly),
		sections
	};
}

/** The document register as it reads it. */
export type DocumentsPage = Awaited<ReturnType<typeof loadDocuments>>;
