import { isLaidOut, type LegacyArchive } from './legacyArchiveRecord';
import type { ArchiveStarter, LegacyArchiveStore } from './legacyArchiveStore';
import type { ArchiveStartGiven } from '$lib/legacyArchives/validateArchiveStart';

/** The archive an export is kept in, whether this call began it, and the link its manifest goes to while it waits for one. */
export type ArchiveStarted = { archive: LegacyArchive; isNew: boolean; manifestUploadUrl: string | null };

/**
 * Begins the archive of an export on a project, or finds the one already begun for the same export, so sending
 * the same export again adds nothing. Until its pieces are laid out it gives a fresh link for its manifest.
 */
export async function startLegacyArchive(store: LegacyArchiveStore, starter: ArchiveStarter, given: ArchiveStartGiven): Promise<ArchiveStarted> {
	const found = await store.findArchive(starter.projectId, given);
	const inserted = found === null ? await store.insertArchive(starter, given) : null;
	const archive = found ?? inserted ?? (await store.findArchive(starter.projectId, given));
	if (archive === null) throw new Error('The legacy archive was neither found nor begun');
	const manifestUploadUrl = isLaidOut(archive) ? null : await store.signManifestUpload(archive);
	return { archive, isNew: inserted !== null, manifestUploadUrl };
}
