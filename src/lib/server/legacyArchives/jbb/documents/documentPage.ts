import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { documentsHrefOf } from '$lib/legacyArchives/jbb/documents/archivedDocument';
import { documentFactsOf } from '$lib/legacyArchives/jbb/documents/documentFacts';
import { folderPathOf } from '$lib/legacyArchives/jbb/documents/documentFolders';
import { documentPagerOf } from '$lib/legacyArchives/jbb/documents/documentPager';
import { readDocumentExtraction } from './documentExtractionReader';
import { readRevisionsWithFiles } from './documentRevisionsReader';
import { readProjectDocuments } from './projectDocumentsReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchDocument = 'The export kept no document at this address.';

/** One document with its revisions newest first, each file opening from the archive, and what was read off its latest sheet. */
export async function loadDocument(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string, documentId: string) {
	if (archive === null) error(notFound, noSuchDocument);
	const { projectFields, folders, documents, revisions } = await readProjectDocuments(supabase, archive, projectId);
	const document = documents.find((candidate) => candidate.documentId === documentId);
	if (projectFields === undefined || document === undefined) error(notFound, noSuchDocument);
	const ownRevisions = await readRevisionsWithFiles(supabase, archive, revisions, documentId);
	const latestRevisionId = document.latestRevision?.revisionId ?? '';
	return {
		project: archivedProjectOf(projectFields),
		documentsHref: documentsHrefOf(projectId),
		pager: documentPagerOf(documents, documentId),
		name: document.name,
		facts: documentFactsOf(document, folderPathOf(folders, document.folderId)),
		revisions: ownRevisions,
		extraction: await readDocumentExtraction(supabase, archive, latestRevisionId)
	};
}

/** A document's page as it reads it. */
export type DocumentPage = Awaited<ReturnType<typeof loadDocument>>;
