import { beforeEach, describe, expect, it, vi } from 'vitest';
import { finishedArchive } from '$lib/server/legacyArchives/legacyArchiveMemoryRows.fixture';
import { fingerprintOf, MemoryArchiveFiles, memoryLinkTo, memoryPieceIds } from '$lib/server/legacyArchives/legacyArchiveMemoryFiles.fixture';
import { notOnTheProject, onTheProject } from '$lib/server/legacyArchives/legacyArchiveExport.fixture';
import { legacyArchiveFileActions } from './legacyArchiveFileActions';
import type { McpCaller } from '../resolveMcpCaller';

const memory = vi.hoisted(() => ({ current: null as unknown as MemoryArchiveFiles }));

vi.mock('$lib/server/legacyArchives/supabaseArchiveRows', () => ({ readArchiveById: async (_supabase: unknown, id: string) => (id === finishedArchive.id ? finishedArchive : null) }));
vi.mock('$lib/server/legacyArchives/supabaseArchiveFiles', () => ({
	readContainersOf: async () => [{ archiveId: finishedArchive.id, container: 'chat-images', fileCount: 1 }, { archiveId: finishedArchive.id, container: 'documents', fileCount: 2 }],
	readFoldersIn: async () => [],
	readFilesIn: async (_supabase: unknown, place: { container: string; folderPath: string }) => filesIn(place),
	readArchivedFile: async (_supabase: unknown, id: string) => currentFiles().files.find((file) => file.id === id) ?? null
}));
vi.mock('$lib/server/legacyArchives/supabaseArchiveSqlFiles', () => ({ readSqlFilesOf: async () => currentFiles().sqlFiles }));
vi.mock('$lib/server/legacyArchives/legacyArchivePieceLinks', async (importOriginal) => {
	const original = await importOriginal<typeof import('$lib/server/legacyArchives/legacyArchivePieceLinks')>();
	const { piecePath } = await import('$lib/server/legacyArchives/legacyArchiveBucket');
	return {
		...original,
		signPieceLink: async (_supabase: unknown, archive: typeof finishedArchive, piece: { id: string }) => memoryLinkTo(piecePath(archive, piece.id)),
		readPieceText: async (_supabase: unknown, archive: typeof finishedArchive, pieceId: string) => currentFiles().bucket.get(piecePath(archive, pieceId)) ?? ''
	};
});

function currentFiles(): MemoryArchiveFiles {
	const { current } = memory;
	return current;
}

function filesIn(place: { container: string; folderPath: string }) {
	const { files } = currentFiles();
	const held = files.filter((file) => file.container === place.container && file.folderPath === place.folderPath);
	return { files: held, fileCount: held.length };
}

const administrator = { ...onTheProject, isAdmin: true } as McpCaller;
const memberOnly = { ...onTheProject, isAdmin: false } as McpCaller;

function run(name: string, input: Record<string, unknown>, caller: McpCaller = memberOnly): Promise<string> {
	const action = legacyArchiveFileActions.find((candidate) => candidate.name === name)!;
	return action.run(caller, input).then(String);
}

function linkIn(answer: string): string {
	return /https:\/\/\S+/.exec(answer)?.[0] ?? '';
}

describe('reading a legacy archive’s files and SQL through the connector', () => {
	beforeEach(() => {
		memory.current = new MemoryArchiveFiles();
	});

	it('lists the containers and a folder’s files, each with its id', async () => {
		expect(await run('list_legacy_archive_files', { archiveId: finishedArchive.id })).toContain('- documents: 2 files');
		const folder = await run('list_legacy_archive_files', { archiveId: finishedArchive.id, container: 'documents', folder: 'jobs/1947' });
		expect(folder).toContain('- file survey.pdf (file id aaaaaaaa-0000-4000-8000-000000000001)');
		expect(folder).toContain('- file photo.jpg (file id aaaaaaaa-0000-4000-8000-000000000002)');
	});

	it('hands back a working link to one file', async () => {
		const answer = await run('get_legacy_archive_file_link', { fileId: memoryPieceIds.survey });
		expect(answer).toContain('documents/jobs/1947/survey.pdf');
		expect(currentFiles().fetch(linkIn(answer))).toBe('%PDF survey');
	});

	it('reads the schema and README in full, and gives the backup’s link to an administrator alone, the file it fetches matching its fingerprint', async () => {
		const forMember = await run('read_legacy_archive_sql', { archiveId: finishedArchive.id });
		expect(forMember).toContain('- Jobs: Id int, Title nvarchar(200)');
		expect(forMember).toContain('# Export 42');
		expect(forMember).toContain('Only an administrator may download database.bacpac.');
		const forAdministrator = await run('read_legacy_archive_sql', { archiveId: finishedArchive.id }, administrator);
		const backup = currentFiles().fetch(linkIn(forAdministrator)) ?? '';
		const { sqlFiles } = currentFiles();
		expect(fingerprintOf(backup)).toBe(sqlFiles[0].sha256);
	});

	it('refuses someone not on the project at every read', async () => {
		const stranger = notOnTheProject;
		expect(await run('list_legacy_archive_files', { archiveId: finishedArchive.id }, stranger)).toContain('No legacy archive on a project you are on');
		expect(await run('get_legacy_archive_file_link', { fileId: memoryPieceIds.survey }, stranger)).toContain('No stored file');
		expect(await run('read_legacy_archive_sql', { archiveId: finishedArchive.id }, stranger)).toContain('No legacy archive on a project you are on');
	});
});
