import type { SupabaseClient } from '@supabase/supabase-js';
import { revisionsNewestFirst, type ArchivedRevision } from '$lib/legacyArchives/jbb/documents/archivedRevision';
import { photoHrefOf } from '$lib/legacyArchives/jbb/progress/archivedProgressPhoto';
import { readFileIdsOf } from '../progress/progressTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** One document's revisions newest first, each with where its kept file opens. */
export async function readRevisionsWithFiles(supabase: SupabaseClient, archive: LegacyArchive, revisions: ArchivedRevision[], documentId: string): Promise<ArchivedRevision[]> {
	const ownRevisions = revisionsNewestFirst(revisions.filter((revision) => revision.documentId === documentId));
	const blobRefs = ownRevisions.map(({ blobRef }) => blobRef).filter((blobRef) => blobRef !== '');
	const fileIds = await readFileIdsOf(supabase, archive.id, blobRefs);
	return ownRevisions.map((revision) => ({ ...revision, href: photoHrefOf(fileIds.get(revision.blobRef) ?? null) }));
}
