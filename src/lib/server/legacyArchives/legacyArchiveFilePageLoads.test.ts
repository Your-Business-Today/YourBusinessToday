import { beforeEach, describe, expect, it, vi } from 'vitest';
import { finishedArchive } from './legacyArchiveMemoryRows.fixture';
import { fingerprintOf, MemoryArchiveFiles, memoryLinkTo, memoryPieceIds } from './legacyArchiveMemoryFiles.fixture';
import { downloadArchivedSqlFile, openArchivedFile } from './legacyArchiveFilePageLoads';
import { readFilesNamedByRow } from './rowFileLinks';

const memory = vi.hoisted(() => ({ current: null as unknown as MemoryArchiveFiles, isAdmin: false }));

vi.mock('$lib/server/auth/requireProjectAccess', () => ({ requireProjectAccess: async (_locals: unknown, id: string) => ({ project: { id } }) }));
vi.mock('$lib/server/auth/getProfileFlags', () => ({ getProfileFlags: async () => ({ isAdmin: memory.isAdmin, isStaff: false, isRestricted: false }) }));
vi.mock('./supabaseArchiveRows', () => ({ readArchiveById: async (_supabase: unknown, id: string) => (id === finishedArchive.id ? finishedArchive : null) }));
vi.mock('./supabaseArchiveSqlFiles', () => ({ readArchivedSqlFile: async (_supabase: unknown, id: string) => currentFiles().sqlFiles.find((sqlFile) => sqlFile.id === id) ?? null }));
vi.mock('./supabaseArchiveFiles', () => ({
	readArchivedFile: async (_supabase: unknown, id: string) => currentFiles().files.find((file) => file.id === id) ?? null,
	readFilesAtPaths: async (_supabase: unknown, _archiveId: string, paths: string[]) => currentFiles().files.filter((file) => paths.includes(file.filePath))
}));
vi.mock('./legacyArchivePieceLinks', async (importOriginal) => {
	const original = await importOriginal<typeof import('./legacyArchivePieceLinks')>();
	const { piecePath } = await import('./legacyArchiveBucket');
	return { ...original, signPieceLink: async (_supabase: unknown, archive: typeof finishedArchive, piece: { id: string }) => memoryLinkTo(piecePath(archive, piece.id)) };
});

function currentFiles(): MemoryArchiveFiles {
	const { current } = memory;
	return current;
}

function visit(pieceId: string, query = '') {
	const url = new URL(`https://ybt.example/projects/${finishedArchive.projectId}/legacy-data/x/${pieceId}${query}`);
	return { locals: { supabase: {} } as App.Locals, params: { projectId: finishedArchive.projectId, pieceId }, url };
}

async function answerTo(opening: Promise<never>): Promise<{ status: number; location?: string }> {
	try {
		await opening;
		return { status: 0 };
	} catch (thrown) {
		return thrown as { status: number; location?: string };
	}
}

describe('opening the archive’s files and downloading its SQL on the site', () => {
	beforeEach(() => {
		memory.current = new MemoryArchiveFiles();
		memory.isAdmin = false;
	});

	it('opens a stored file through a link to the file itself', async () => {
		const answer = await answerTo(openArchivedFile(visit(memoryPieceIds.photo)));
		const files = currentFiles();
		expect(answer.status).toBe(303);
		expect(files.fetch(answer.location!)).toBe('JPEG photo');
	});

	it('lets an administrator download the database backup, whose file matches the fingerprint kept when it arrived', async () => {
		memory.isAdmin = true;
		const answer = await answerTo(downloadArchivedSqlFile(visit(memoryPieceIds.backup)));
		expect(answer.status).toBe(303);
		const files = currentFiles();
		const backup = files.fetch(answer.location!) ?? '';
		const { sqlFiles } = files;
		expect(fingerprintOf(backup)).toBe(sqlFiles[0].sha256);
	});

	it('refuses the backup to a project member who is not an administrator, and lets them download the schema', async () => {
		expect((await answerTo(downloadArchivedSqlFile(visit(memoryPieceIds.backup)))).status).toBe(403);
		expect((await answerTo(downloadArchivedSqlFile(visit(memoryPieceIds.schema)))).status).toBe(303);
	});

	it('links a row’s field to the stored file it names', async () => {
		const row = { rowNumber: 1, fields: { Title: 'Kitchen refit', Survey: 'documents/jobs/1947/survey.pdf', Photo: 'jobs/1947/photo.jpg' } };
		const named = await readFilesNamedByRow({} as never, finishedArchive.id, row);
		expect(Object.keys(named).sort()).toEqual(['Photo', 'Survey']);
		const { Survey: survey } = named;
		expect(survey.id).toBe(memoryPieceIds.survey);
	});
});
