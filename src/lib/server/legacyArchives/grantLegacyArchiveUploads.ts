import { LegacyArchiveLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import { layOutLegacyArchive } from './layOutLegacyArchive';
import type { ArchiveCounts, LegacyArchiveStore } from './legacyArchiveStore';
import type { LegacyArchive } from './legacyArchiveRecord';

/** The one link to the list of upload links the script sends to, how many it holds, and where the archive stands. */
export type UploadsGranted = { sendingListUrl: string | null; granted: number; counts: ArchiveCounts } | { refusal: string };

/** Lays out the archive if it waits for that, then grants upload links for as many waiting pieces as one list holds. */
export async function grantLegacyArchiveUploads(store: LegacyArchiveStore, archive: LegacyArchive): Promise<UploadsGranted> {
	const laidOut = await layOutLegacyArchive(store, archive);
	if ('refusal' in laidOut) return laidOut;
	const waiting = await store.readWaitingPieces(laidOut.archive, LegacyArchiveLimits.mostLinksGranted);
	const sendingListUrl = waiting.length === 0 ? null : await store.publishSendingList(laidOut.archive, waiting);
	const counts = await store.countPieces(laidOut.archive);
	return { sendingListUrl, granted: waiting.length, counts };
}
