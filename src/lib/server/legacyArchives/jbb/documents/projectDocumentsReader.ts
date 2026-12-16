import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedDocumentOf, documentsInRegisterOrder, type ArchivedDocument } from '$lib/legacyArchives/jbb/documents/archivedDocument';
import { archivedRevisionOf, type ArchivedRevision } from '$lib/legacyArchives/jbb/documents/archivedRevision';
import { documentFolderOf, type DocumentFolder } from '$lib/legacyArchives/jbb/documents/documentFolders';
import { readFieldsOf } from '../progress/progressTables';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { DocumentTables } from './documentTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** A project's document register as the export kept it: the project's row, its folders, its documents in register order and their revisions. */
export type ProjectDocuments = {
	projectFields: Record<string, string> | undefined;
	folders: DocumentFolder[];
	documents: ArchivedDocument[];
	revisions: ArchivedRevision[];
};

/** Everything a project's document register reads, in one go. */
export async function readProjectDocuments(supabase: SupabaseClient, archive: LegacyArchive, projectId: string): Promise<ProjectDocuments> {
	const [projectRows, documentRows, revisionRows, folderRows] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, DocumentTables.documents, projectId),
		readFieldsOf(supabase, archive.id, DocumentTables.revisions),
		readRowsOfProject(supabase, archive, DocumentTables.folders, projectId)
	]);
	const documentIds = new Set(documentRows.map((fields) => fields.DrawingId));
	const revisions = revisionRows.filter((fields) => documentIds.has(fields.DrawingId)).map((fields) => archivedRevisionOf(fields));
	return {
		projectFields: projectRows[0],
		folders: folderRows.map(documentFolderOf),
		documents: documentsInRegisterOrder(documentRows.map((fields) => archivedDocumentOf(fields, revisions))),
		revisions
	};
}
