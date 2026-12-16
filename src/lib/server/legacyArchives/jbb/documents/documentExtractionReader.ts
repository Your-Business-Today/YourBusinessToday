import type { SupabaseClient } from '@supabase/supabase-js';
import { documentExtractionOf, type DocumentExtraction } from '$lib/legacyArchives/jbb/documents/documentExtraction';
import { readFieldsOf } from '../progress/progressTables';
import { DocumentTables } from './documentTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** What the portal last read off a revision's sheet; none for a revision it never finished reading. */
export async function readDocumentExtraction(supabase: SupabaseClient, archive: LegacyArchive, revisionId: string): Promise<DocumentExtraction | null> {
	if (revisionId === '') return null;
	const [extractions, dimensions, callouts, shapes] = await Promise.all([
		readFieldsOf(supabase, archive.id, DocumentTables.extractions),
		readFieldsOf(supabase, archive.id, DocumentTables.dimensions),
		readFieldsOf(supabase, archive.id, DocumentTables.callouts),
		readFieldsOf(supabase, archive.id, DocumentTables.shapes)
	]);
	return documentExtractionOf(revisionId, { extractions, dimensions, callouts, shapes });
}
