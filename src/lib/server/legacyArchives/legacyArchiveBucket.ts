import type { LegacyArchive } from './legacyArchiveRecord';

/** The private bucket a project's legacy archives are kept in (migration 0309). */
export const legacyArchiveBucket = 'legacy-archives';

const folders = { manifests: 'manifests', sending: 'sending', pieces: 'pieces' } as const;

/** Where everything an archive keeps sits: under its project and its own id. */
export function archiveFolder(archive: LegacyArchive): string {
	return `${archive.projectId}/${archive.id}`;
}

/** Where the manifests sent for an archive are kept, the newest being the one laid out. */
export function manifestFolder(archive: LegacyArchive): string {
	return `${archiveFolder(archive)}/${folders.manifests}`;
}

/** Where one manifest sent for an archive is kept. */
export function manifestPath(archive: LegacyArchive, attemptId: string): string {
	return `${manifestFolder(archive)}/${attemptId}.json`;
}

/** Where one list of upload links for the person's script is kept. */
export function sendingListPath(archive: LegacyArchive, listId: string): string {
	return `${archiveFolder(archive)}/${folders.sending}/${listId}.json`;
}

/** Where one piece of an export is kept once sent: a table's CSV, a stored file or a kept SQL file, by the piece's own id. */
export function piecePath(archive: LegacyArchive, pieceId: string): string {
	return `${archiveFolder(archive)}/${folders.pieces}/${pieceId}`;
}
