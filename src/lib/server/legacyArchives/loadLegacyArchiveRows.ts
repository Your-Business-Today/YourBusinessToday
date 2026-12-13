import { LegacyArchiveRowLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import { csvRecords } from '$lib/legacyArchives/csvRecords';
import type { ArchiveTable } from './archiveTableRecord';
import type { LegacyArchive } from './legacyArchiveRecord';

/** One batch of rows to load: where it starts in the CSV, each row's fields by column name, and whether the CSV ends with it. */
export type RowBatch = { firstRowNumber: number; rows: Record<string, string>[]; isLast: boolean };

/** Where the rows of an archive's tables are loaded from and into. */
export type ArchiveRowLoadingStore = {
	readTablesWaitingForRows: (archive: LegacyArchive) => Promise<ArchiveTable[]>;
	readTableCsv: (archive: LegacyArchive, table: ArchiveTable) => Promise<string>;
	loadBatch: (table: ArchiveTable, batch: RowBatch) => Promise<number>;
};

/** What one call of the load did: the tables read to their end, the rows loaded now, and the tables still waiting. */
export type RowLoading = { tablesFinished: string[]; rowsLoadedNow: number; tablesWaiting: string[] };

/** When the load must stop, so it ends inside a function's time limit. */
export type LoadingClock = { hasRunOut: () => boolean };

/** A clock that runs out after the loading time one call is given. */
export function loadingClockFromNow(): LoadingClock {
	const stopAt = Date.now() + LegacyArchiveRowLimits.loadingMillisecondsPerCall;
	return { hasRunOut: () => Date.now() >= stopAt };
}

/** Loads the rows of the archive's tables a table at a time, a batch at a time, carrying on from where the last call stopped. */
export async function loadLegacyArchiveRows(store: ArchiveRowLoadingStore, archive: LegacyArchive, clock: LoadingClock): Promise<RowLoading> {
	const loading: RowLoading = { tablesFinished: [], rowsLoadedNow: 0, tablesWaiting: [] };
	const waiting = await store.readTablesWaitingForRows(archive);
	for (const table of waiting) {
		const isFinished = !clock.hasRunOut() && (await loadTable(store, archive, table, clock, loading));
		if (isFinished) loading.tablesFinished.push(table.tableName);
		if (!isFinished) loading.tablesWaiting.push(table.tableName);
	}
	return loading;
}

async function loadTable(store: ArchiveRowLoadingStore, archive: LegacyArchive, table: ArchiveTable, clock: LoadingClock, loading: RowLoading): Promise<boolean> {
	const [header = [], ...records] = csvRecords(await store.readTableCsv(archive, table));
	const { rowsPerLoadingBatch } = LegacyArchiveRowLimits;
	let loadedRowCount = table.loadedRowCount;
	do {
		const batchRecords = records.slice(loadedRowCount, loadedRowCount + rowsPerLoadingBatch);
		const isLast = loadedRowCount + batchRecords.length >= records.length;
		const rows = batchRecords.map((record) => fieldsByName(header, record));
		loadedRowCount = await store.loadBatch(table, { firstRowNumber: loadedRowCount + 1, rows, isLast });
		loading.rowsLoadedNow += batchRecords.length;
		if (isLast) return true;
	} while (!clock.hasRunOut());
	return false;
}

function fieldsByName(header: string[], record: string[]): Record<string, string> {
	return Object.fromEntries(header.map((name, place) => [name, record[place]]).filter(([, value]) => value !== undefined));
}
