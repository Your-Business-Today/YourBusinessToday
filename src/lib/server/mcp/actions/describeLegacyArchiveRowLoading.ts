import { describeArchive, legacyArchiveActionNames } from './describeLegacyArchive';
import { legacyArchiveReadingActionNames } from './describeLegacyArchiveReading';
import type { LegacyArchive } from '$lib/server/legacyArchives/legacyArchiveRecord';
import type { RowLoading } from '$lib/server/legacyArchives/loadLegacyArchiveRows';

/** What one call of the load did, and whether to call it again. */
export function describeRowLoading(archive: LegacyArchive, loading: RowLoading): string {
	const { tablesFinished, rowsLoadedNow, tablesWaiting } = loading;
	const finished = tablesFinished.length === 0 ? '' : ` Read to the end: ${tablesFinished.join(', ')}.`;
	const opening = `Loaded ${rowsLoadedNow} rows of ${describeArchive(archive)} now.${finished}`;
	const checkCounts = `Call ${legacyArchiveReadingActionNames.tables} with projectId ${archive.projectId} to see each table's rows against the count the export declared.`;
	if (tablesWaiting.length === 0) return `${opening} Every table's rows are loaded. ${checkCounts}`;
	return `${opening} Still waiting: ${tablesWaiting.join(', ')}. Call ${legacyArchiveActionNames.load} with archiveId ${archive.id} again.`;
}
