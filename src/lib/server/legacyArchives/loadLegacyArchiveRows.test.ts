import { beforeEach, describe, expect, it } from 'vitest';
import { finishedArchive, MemoryArchiveRows } from './legacyArchiveMemoryRows.fixture';
import { loadLegacyArchiveRows, type LoadingClock } from './loadLegacyArchiveRows';
import { holdsEveryDeclaredRow } from './archiveTableRecord';

const neverRunsOut: LoadingClock = { hasRunOut: () => false };
const alreadyRunOut: LoadingClock = { hasRunOut: () => true };

describe('loading the rows of an archive’s tables', () => {
	let memory: MemoryArchiveRows;

	beforeEach(() => {
		memory = new MemoryArchiveRows();
	});

	it('loads each table’s rows by column name and place, and they equal the count the export declared', async () => {
		const loading = await loadLegacyArchiveRows(memory.loadingStore, finishedArchive, neverRunsOut);
		expect(loading).toEqual({ tablesFinished: ['Clients', 'Jobs'], rowsLoadedNow: 5, tablesWaiting: [] });
		expect(memory.rows.get('table-Jobs')).toContainEqual({ rowNumber: 2, fields: { Id: '2', Title: 'Loft, with dormer' } });
		expect(memory.tables.every(holdsEveryDeclaredRow)).toBe(true);
	});

	it('stops when its time runs out and carries on where it left off, never loading a row twice', async () => {
		const stopped = await loadLegacyArchiveRows(memory.loadingStore, finishedArchive, alreadyRunOut);
		expect(stopped.tablesWaiting).toEqual(['Clients', 'Jobs']);
		await loadLegacyArchiveRows(memory.loadingStore, finishedArchive, neverRunsOut);
		const again = await loadLegacyArchiveRows(memory.loadingStore, finishedArchive, neverRunsOut);
		expect(again).toEqual({ tablesFinished: [], rowsLoadedNow: 0, tablesWaiting: [] });
		expect(memory.rows.get('table-Jobs')).toHaveLength(3);
	});

	it('says so when a CSV holds fewer rows than the export declared', async () => {
		const jobs = memory.tables.find(({ tableName }) => tableName === 'Jobs')!;
		jobs.declaredRowCount = 4;
		await loadLegacyArchiveRows(memory.loadingStore, finishedArchive, neverRunsOut);
		expect(holdsEveryDeclaredRow(jobs)).toBe(false);
	});
});
