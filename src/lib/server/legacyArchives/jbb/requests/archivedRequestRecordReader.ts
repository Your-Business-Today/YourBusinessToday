import type { SupabaseClient } from '@supabase/supabase-js';
import type { ArchivedProject } from '$lib/legacyArchives/jbb/projects/archivedProject';
import type { ArchivedRequest } from '$lib/legacyArchives/jbb/requests/archivedRequest';
import { RequestTables, readRequestsOfProject } from './archivedRequestsReader';
import { readArchivedTableRows } from '../../supabaseArchivedTableRows';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** One request with everything the portal kept beside it: its itemised queries, its messages and its attachments. */
export type ArchivedRequestRecord = {
	project: ArchivedProject;
	request: ArchivedRequest;
	items: Record<string, string>[];
	messages: Record<string, string>[];
	attachments: Record<string, string>[];
};

/** The request on that project, or none when the export kept no such request there. */
export async function readArchivedRequestRecord(
	supabase: SupabaseClient,
	archive: LegacyArchive,
	projectId: string,
	requestId: string
): Promise<ArchivedRequestRecord | null> {
	const ofProject = await readRequestsOfProject(supabase, archive, projectId);
	const request = ofProject?.requests.find((kept) => kept.requestId === requestId);
	if (ofProject === null || request === undefined) return null;
	const rowsOf = (tableName: string) => readRowsOfRequest(supabase, archive, tableName, requestId);
	const [items, messages, attachments] = await Promise.all([RequestTables.items, RequestTables.messages, RequestTables.attachments].map(rowsOf));
	return { project: ofProject.project, request, items: byPosition(items), messages: byPosted(messages), attachments };
}

async function readRowsOfRequest(supabase: SupabaseClient, archive: LegacyArchive, tableName: string, requestId: string) {
	const rows = await readArchivedTableRows(supabase, archive.id, tableName);
	return rows.map(({ fields }) => fields).filter((fields) => fields.RequestId === requestId);
}

function byPosition(items: Record<string, string>[]) {
	return [...items].sort((first, second) => Number(first.Position) - Number(second.Position));
}

function byPosted(messages: Record<string, string>[]) {
	return [...messages].sort((first, second) => (first.PostedAt ?? '').localeCompare(second.PostedAt ?? ''));
}
