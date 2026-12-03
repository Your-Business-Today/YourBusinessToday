import { layOutLegacyArchive } from './layOutLegacyArchive';
import type { ArchiveCounts, ArrivalsRecorded, LegacyArchiveStore } from './legacyArchiveStore';
import type { LegacyArchive } from './legacyArchiveRecord';

/** What recording the arrivals found, and where the archive stands after it. */
export type ArrivalsReport = (ArrivalsRecorded & { counts: ArchiveCounts }) | { refusal: string };

/** Keeps every waiting piece whose file has arrived at the size the export declared; a piece recorded already is never counted again. */
export async function recordLegacyArchiveArrivals(store: LegacyArchiveStore, archive: LegacyArchive): Promise<ArrivalsReport> {
	const laidOut = await layOutLegacyArchive(store, archive);
	if ('refusal' in laidOut) return laidOut;
	const recorded = await store.recordArrivals(laidOut.archive);
	const counts = await store.countPieces(laidOut.archive);
	return { ...recorded, counts };
}
