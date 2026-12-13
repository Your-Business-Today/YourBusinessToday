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
