import { beforeEach, describe, expect, it, vi } from 'vitest';
import { legacyArchiveActions } from './legacyArchiveActions';
import { MemoryArchives } from '$lib/server/legacyArchives/legacyArchiveMemoryStore.fixture';
import { exportNamed, madeUpExport, notOnTheProject, onTheProject, sendThroughList } from '$lib/server/legacyArchives/legacyArchiveExport.fixture';

const memory = vi.hoisted(() => ({ current: null as unknown as MemoryArchives }));

vi.mock('$lib/server/legacyArchives/legacyArchiveStoreFor', () => ({ legacyArchiveStoreFor: () => currentStore() }));
vi.mock('$lib/server/projects/getProject', () => ({ getProject: async (_supabase: unknown, id: string) => ({ id, name: 'Harbour' }) }));

function currentStore() {
	const { current } = memory;
	return current.store;
}

function piecesKept() {
	const { pieces } = memory.current;
	return pieces;
}

function firstArchive() {
	const { archives } = memory.current;
	return archives[0];
}

function run(name: string, input: Record<string, unknown>, caller = onTheProject): Promise<string> {
	const action = legacyArchiveActions.find((candidate) => candidate.name === name)!;
	return action.run(caller, input).then(String);
}

async function startAndSendManifest(): Promise<string> {
	await run('start_legacy_archive', exportNamed);
	const archiveId = firstArchive().id;
	const { manifests } = memory.current;
	manifests.set(archiveId, madeUpExport);
	return archiveId;
}

async function sendEverything(archiveId: string, heldBack: string[] = []): Promise<void> {
	const granted = await run('grant_legacy_archive_uploads', { archiveId });
	const listAddress = /tools\/legacy_archive send [^"]*"([^"]+)"/.exec(granted)?.[1] ?? '';
	sendThroughList(memory.current, listAddress, heldBack);
	await run('record_legacy_archive_arrivals', { archiveId });
}

describe('taking a portal’s export into a project’s legacy archive', () => {
	beforeEach(() => {
		memory.current = new MemoryArchives();
	});

	it('reads complete once two tables, three files and the SQL files are sent, with the export’s own counts', async () => {
		const archiveId = await startAndSendManifest();
		await sendEverything(archiveId);
		const answer = await run('finish_legacy_archive', { archiveId });
		expect(answer).toContain('it reads complete');
		expect(answer).toContain('It declares 2 tables (5 rows), 3 files and 3 SQL files');
		expect(answer).toContain('8 pieces arrived, 0 waiting');
		expect(firstArchive().completedAt).not.toBeNull();
	});

	it('adds nothing when the same export is sent again', async () => {
		const archiveId = await startAndSendManifest();
		await sendEverything(archiveId);
		await run('finish_legacy_archive', { archiveId });
		const again = await run('start_legacy_archive', exportNamed);
		expect(again).toContain('begun before, so nothing new was added');
		expect(await run('grant_legacy_archive_uploads', { archiveId })).toContain('Every piece has arrived');
		expect(await run('record_legacy_archive_arrivals', { archiveId })).toContain('0 pieces recorded now');
		const { archives, pieces } = memory.current;
		expect(archives).toHaveLength(1);
		expect(pieces).toHaveLength(8);
	});

	it('stays incomplete with one file held back, and names the file', async () => {
		const archiveId = await startAndSendManifest();
		await sendEverything(archiveId, ['files/documents/jobs/1947/survey.pdf']);
		const answer = await run('finish_legacy_archive', { archiveId });
		expect(answer).toContain('Not finished: still missing files/documents/jobs/1947/survey.pdf.');
		expect(firstArchive().completedAt).toBeNull();
	});

	it('refuses someone not on the project at every action', async () => {
		const archiveId = await startAndSendManifest();
		expect(await run('start_legacy_archive', exportNamed, notOnTheProject)).toContain('No project you are on has that id');
		for (const name of ['grant_legacy_archive_uploads', 'record_legacy_archive_arrivals', 'finish_legacy_archive']) {
			expect(await run(name, { archiveId }, notOnTheProject)).toContain('No legacy archive on a project you are on');
		}
		expect(piecesKept()).toHaveLength(0);
	});

	it('refuses by name a manifest or a start that does not fit, keeping nothing', async () => {
		expect(await run('start_legacy_archive', { ...exportNamed, exportBuiltAt: 'yesterday' })).toContain('Not started: exportBuiltAt');
		const archiveId = await startAndSendManifest();
		const { manifests } = memory.current;
		const { sqlFiles } = madeUpExport;
		manifests.set(archiveId, { ...madeUpExport, sqlFiles: sqlFiles.slice(1) });
		expect(await run('grant_legacy_archive_uploads', { archiveId })).toContain('the export declares no database.bacpac');
		expect(piecesKept()).toHaveLength(0);
	});
});
