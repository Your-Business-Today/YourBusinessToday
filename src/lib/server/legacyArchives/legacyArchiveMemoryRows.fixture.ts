import { LegacyArchiveRowLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import type { ArchiveRow, ArchiveTable } from './archiveTableRecord';
import type { ArchiveRowLoadingStore } from './loadLegacyArchiveRows';
import type { ArchiveRowsQuery } from '$lib/legacyArchives/archiveRowsQuery';
import type { LegacyArchive } from './legacyArchiveRecord';

const harbourId = '11111111-1111-4111-8111-111111111111';

/** A finished archive of the made-up export, on the project the made-up callers own or do not. */
export const finishedArchive: LegacyArchive = {
	id: 'archive-1',
	projectId: harbourId,
	sourceSystem: 'Jewel Bespoke Build portal',
	exportReference: 'export-42',
	exportBuiltAt: '2026-12-03T14:05:00Z',
	loadedBy: 'james',
	startedAt: '2026-12-03T15:00:00Z',
	laidOutAt: '2026-12-03T15:01:00Z',
	completedAt: '2026-12-03T15:30:00Z'
};

/** The made-up export's two tables as their CSVs arrived. */
export const madeUpCsvs: Record<string, string> = {
	Jobs: 'Id,Title\r\n1,Kitchen refit\r\n2,"Loft, with dormer"\r\n3,Oak staircase\r\n',
	Clients: 'Id,Name\r\n1,Harbour Homes\r\n2,Meadow Builds\r\n'
};

function arrivedTable(name: string, declaredRowCount: number): ArchiveTable {
	const columns = [{ name: 'Id', type: 'int' }, { name: name === 'Jobs' ? 'Title' : 'Name', type: 'nvarchar(200)' }];
	const columnNames = columns.map((column) => column.name);
	return { id: `table-${name}`, archiveId: finishedArchive.id, tableName: name, columns, columnNames, columnCount: columns.length, declaredRowCount, loadedRowCount: 0, hasArrived: true, isLoaded: false };
}

/** The rows of an archive's tables held in memory: loaded as the database's function loads them, and read as its queries read them. */
export class MemoryArchiveRows {
	tables: ArchiveTable[] = [arrivedTable('Clients', 2), arrivedTable('Jobs', 3)];
	rows = new Map<string, ArchiveRow[]>();
	batchesLoaded = 0;

	get loadingStore(): ArchiveRowLoadingStore {
		return {
			readTablesWaitingForRows: async () => this.tables.filter((table) => table.hasArrived && !table.isLoaded),
			readTableCsv: async (_archive, table) => madeUpCsvs[table.tableName],
			loadBatch: async (table, batch) => this.load(table.id, batch.firstRowNumber, batch.rows, batch.isLast)
		};
	}

	load(tableId: string, firstRowNumber: number, batchRows: Record<string, string>[], isLast: boolean): number {
		const table = this.tables.find(({ id }) => id === tableId)!;
		const kept = this.rows.get(tableId) ?? [];
		batchRows.forEach((fields, place) => {
			const rowNumber = firstRowNumber + place;
			if (!kept.some((row) => row.rowNumber === rowNumber)) kept.push({ rowNumber, fields });
		});
		this.rows.set(tableId, kept);
		this.batchesLoaded += 1;
		table.loadedRowCount = Math.max(table.loadedRowCount, firstRowNumber + batchRows.length - 1);
		table.isLoaded = isLast;
		return table.loadedRowCount;
	}

	page(table: ArchiveTable, query: ArchiveRowsQuery): { rows: ArchiveRow[]; matchingRowCount: number } {
		const search = query.search.toLowerCase();
		const holdsSearch = (row: ArchiveRow) => Object.values(row.fields).some((value) => value.toLowerCase().includes(search));
		const matching = (this.rows.get(table.id) ?? []).filter(holdsSearch);
		const sortColumn = query.sortColumn;
		const sorted = sortColumn === null ? matching : [...matching].sort((one, other) => one.fields[sortColumn].localeCompare(other.fields[sortColumn]));
		const ordered = query.isDescending ? sorted.reverse() : sorted;
		const { rowsPerPage } = LegacyArchiveRowLimits;
		const firstPlace = (query.pageNumber - 1) * rowsPerPage;
		return { rows: ordered.slice(firstPlace, firstPlace + rowsPerPage), matchingRowCount: matching.length };
	}
}
