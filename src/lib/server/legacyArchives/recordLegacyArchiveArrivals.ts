import { layOutLegacyArchive } from './layOutLegacyArchive';
import type { ArchiveCounts, ArrivalsRecorded, LegacyArchiveStore } from './legacyArchiveStore';
import { isFinished, type LegacyArchive } from './legacyArchiveRecord';

/** What recording the arrivals found, and where the archive stands after it. */
export type ArrivalsReport = (ArrivalsRecorded & { counts: ArchiveCounts }) | { refusal: string };

const nothingRecorded: ArrivalsRecorded = { recorded: 0, mismatched: [] };

/** Keeps every waiting piece whose file has arrived at the size the export declared; a piece recorded already is never counted again, and a finished archive is never written to. */
export async function recordLegacyArchiveArrivals(store: LegacyArchiveStore, archive: LegacyArchive): Promise<ArrivalsReport> {
	const laidOut = await layOutLegacyArchive(store, archive);
	if ('refusal' in laidOut) return laidOut;
	const recorded = isFinished(archive) ? nothingRecorded : await store.recordArrivals(laidOut.archive);
	const counts = await store.countPieces(laidOut.archive);
	return { ...recorded, counts };
}
