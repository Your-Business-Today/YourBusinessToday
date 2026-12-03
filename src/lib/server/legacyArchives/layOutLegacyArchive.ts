import { isLaidOut, type LegacyArchive } from './legacyArchiveRecord';
import { validateArchiveManifest } from '$lib/legacyArchives/validateArchiveManifest';
import type { LegacyArchiveStore } from './legacyArchiveStore';

/** The archive with its pieces laid out, or the sentence saying why they cannot be yet. */
export type LaidOutArchive = { archive: LegacyArchive } | { refusal: string };

const noManifestYet =
	'No manifest has arrived for this archive yet. Send it to the link start_legacy_archive gave, with the script\'s manifest command, then call again.';

/** Lays out every piece the newest manifest declares, once; a manifest that does not fit is refused by name and nothing is laid out. */
export async function layOutLegacyArchive(store: LegacyArchiveStore, archive: LegacyArchive): Promise<LaidOutArchive> {
	if (isLaidOut(archive)) return { archive };
	const sent = await store.readLatestManifest(archive);
	if (sent === null) return { refusal: noManifestYet };
	const manifest = validateArchiveManifest(sent);
	if (typeof manifest === 'string') {
		return { refusal: `The manifest sent is refused: ${manifest}. Nothing was laid out; send a corrected manifest to a fresh link from start_legacy_archive.` };
	}
	await store.layOut(archive, manifest);
	return { archive: { ...archive, laidOutAt: new Date().toISOString() } };
}
