import { beforeEach, describe, expect, it, vi } from 'vitest';
import { finishedArchive, MemoryArchiveRows } from '$lib/server/legacyArchives/legacyArchiveMemoryRows.fixture';
import { notOnTheProject, onTheProject } from '$lib/server/legacyArchives/legacyArchiveExport.fixture';
import { legacyArchiveActions } from './legacyArchiveActions';
import { legacyArchiveReadActions } from './legacyArchiveReadActions';
import type { ArchiveRowsQuery } from '$lib/legacyArchives/archiveRowsQuery';
import type { ArchiveTable } from '$lib/server/legacyArchives/archiveTableRecord';

const memory = vi.hoisted(() => ({ current: null as unknown as MemoryArchiveRows }));

vi.mock('$lib/server/projects/getProject', () => ({ getProject: async (_supabase: unknown, id: string) => ({ id, name: 'Harbour' }) }));
vi.mock('$lib/server/legacyArchives/supabaseArchiveRows', () => ({ readArchiveById: async (_supabase: unknown, id: string) => (id === finishedArchive.id ? finishedArchive : null) }));
vi.mock('$lib/server/legacyArchives/legacyArchiveStoreFor', () => ({ legacyArchiveStoreFor: () => ({ readArchive: async () => finishedArchive }) }));
vi.mock('$lib/server/legacyArchives/supabaseArchiveRowLoading', () => ({ archiveRowLoadingStoreFor: () => currentRows().loadingStore }));
vi.mock('$lib/server/legacyArchives/supabaseArchiveReading', () => ({
	readArchivesOnProject: async (_supabase: unknown, projectId: string) => (projectId === finishedArchive.projectId ? [finishedArchive] : []),
	readTablesOfArchives: async () => currentRows().tables,
	readArchivedTable: async (_supabase: unknown, id: string) => tableWithId(id),
	readArchivedRowsPage: async (_supabase: unknown, table: ArchiveTable, query: ArchiveRowsQuery) => currentRows().page(table, query),
	readArchivedRow: async (_supabase: unknown, table: ArchiveTable, rowNumber: number) => rowAt(table, rowNumber)
}));

function currentRows(): MemoryArchiveRows {
	const { current } = memory;
	return current;
}

function tableWithId(id: string): ArchiveTable | null {
	const { tables } = currentRows();
	return tables.find((table) => table.id === id) ?? null;
}

function rowAt(table: ArchiveTable, rowNumber: number) {
	const { rows } = currentRows();
	const kept = rows.get(table.id) ?? [];
	return kept.find((row) => row.rowNumber === rowNumber) ?? null;
}

const everyAction = [...legacyArchiveActions, ...legacyArchiveReadActions];

function run(name: string, input: Record<string, unknown>, caller = onTheProject): Promise<string> {
	const action = everyAction.find((candidate) => candidate.name === name)!;
	return action.run(caller, input).then(String);
}

describe('reading a legacy archive’s tables through the connector', () => {
	beforeEach(async () => {
		memory.current = new MemoryArchiveRows();
		await run('load_legacy_archive_rows', { archiveId: finishedArchive.id });
	});

	it('lists both tables with the row counts of their CSVs, and says they equal what the export declared', async () => {
		const answer = await run('list_legacy_archive_tables', { projectId: finishedArchive.projectId });
		expect(answer).toContain('- Clients (table id table-Clients): 2 columns. All 2 rows loaded, as the export declared.');
		expect(answer).toContain('- Jobs (table id table-Jobs): 2 columns. All 3 rows loaded, as the export declared.');
	});

	it('finds a known row by searching the whole table, and reads it in full', async () => {
		const found = await run('read_legacy_archive_rows', { tableId: 'table-Jobs', search: 'dormer' });
		expect(found).toContain('Jobs: 1 rows match "dormer". Page 1 of 1.');
		expect(found).toContain('- Row 2: Id: 2; Title: Loft, with dormer');
		expect(await run('read_legacy_archive_row', { tableId: 'table-Jobs', rowNumber: 2 })).toContain('- Title: Loft, with dormer');
	});

	it('sorts by any column, and refuses one the table does not have', async () => {
		const sorted = await run('read_legacy_archive_rows', { tableId: 'table-Jobs', sortColumn: 'Title', direction: 'descending' });
		expect(sorted.indexOf('Oak staircase')).toBeLessThan(sorted.indexOf('Kitchen refit'));
		expect(await run('read_legacy_archive_rows', { tableId: 'table-Jobs', sortColumn: 'Colour' })).toContain('Not read: sortColumn');
	});

	it('refuses someone not on the project at every read', async () => {
		expect(await run('list_legacy_archive_tables', { projectId: finishedArchive.projectId }, notOnTheProject)).toContain('No project you are on');
		expect(await run('read_legacy_archive_rows', { tableId: 'table-Jobs' }, notOnTheProject)).toContain('No archived table on a project you are on');
		expect(await run('read_legacy_archive_row', { tableId: 'table-Jobs', rowNumber: 1 }, notOnTheProject)).toContain('No archived table');
		expect(await run('load_legacy_archive_rows', { archiveId: finishedArchive.id }, notOnTheProject)).toContain('No legacy archive on a project');
	});

	it('loads only a finished archive, and says when every table is loaded', async () => {
		expect(await run('load_legacy_archive_rows', { archiveId: finishedArchive.id })).toContain('Every table\'s rows are loaded.');
	});
});
