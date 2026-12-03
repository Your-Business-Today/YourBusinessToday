import { LegacyArchiveLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import { isFinished, isLaidOut, type LegacyArchive } from './legacyArchiveRecord';
import type { ArchiveCounts, LegacyArchiveStore } from './legacyArchiveStore';

export const finishings = { finished: 'finished', alreadyFinished: 'already_finished', notLaidOut: 'not_laid_out', missing: 'missing' } as const;

/** The archive finished with what it holds, or still waiting with the pieces that have not arrived. */
export type ArchiveFinishing =
	| { status: 'finished'; counts: ArchiveCounts }
	| { status: 'already_finished'; counts: ArchiveCounts }
	| { status: 'not_laid_out' }
	| { status: 'missing'; counts: ArchiveCounts; missing: string[] };

/** Compares what arrived with what the export declares, and finishes the archive only when nothing is missing. */
export async function finishLegacyArchive(store: LegacyArchiveStore, archive: LegacyArchive): Promise<ArchiveFinishing> {
	if (!isLaidOut(archive)) return { status: finishings.notLaidOut };
	const counts = await store.countPieces(archive);
	if (isFinished(archive)) return { status: finishings.alreadyFinished, counts };
	const { waiting } = counts;
	if (waiting > 0) return missingFrom(store, archive, counts);
	const isComplete = await store.markComplete(archive);
	if (isComplete) return { status: finishings.finished, counts };
	const countsNow = await store.countPieces(archive);
	return missingFrom(store, archive, countsNow);
}

async function missingFrom(store: LegacyArchiveStore, archive: LegacyArchive, counts: ArchiveCounts): Promise<ArchiveFinishing> {
	const waiting = await store.readWaitingPieces(archive, LegacyArchiveLimits.mostMissingNamed);
	return { status: finishings.missing, counts, missing: waiting.map((piece) => piece.exportPath) };
}
