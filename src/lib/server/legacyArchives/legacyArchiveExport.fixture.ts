import type { ArchiveManifest } from '$lib/legacyArchives/legacyArchiveManifest';
import type { MemoryArchives } from './legacyArchiveMemoryStore.fixture';
import type { McpCaller } from '$lib/server/mcp/resolveMcpCaller';

const harbourId = '11111111-1111-4111-8111-111111111111';

/** Someone who owns the project the export is kept on, and someone not on it. */
export const onTheProject = { accountId: 'james', ownedProjectIds: [harbourId], memberProjectIds: [], supabase: {} } as unknown as McpCaller;
export const notOnTheProject = { accountId: 'stranger', ownedProjectIds: [], memberProjectIds: [], supabase: {} } as unknown as McpCaller;

/** The export as start_legacy_archive names it. */
export const exportNamed = { projectId: harbourId, sourceSystem: 'Jewel Bespoke Build portal', exportReference: 'export-42', exportBuiltAt: '2026-12-03T14:05:00Z' };

const fingerprint = (digit: string) => digit.repeat(64);

/** A made-up export of two tables, three files and the SQL files beside them. */
export const madeUpExport: ArchiveManifest = {
	tables: [
		{ name: 'Jobs', columns: [{ name: 'Id', type: 'int' }, { name: 'Title', type: 'nvarchar(200)' }], rowCount: 3, byteCount: 120, sha256: fingerprint('a') },
		{ name: 'Clients', columns: [{ name: 'Id', type: 'int' }, { name: 'Name', type: 'nvarchar(120)' }], rowCount: 2, byteCount: 80, sha256: fingerprint('b') }
	],
	files: [
		{ container: 'documents', path: 'jobs/1947/survey.pdf', byteCount: 2048, sha256: fingerprint('c') },
		{ container: 'documents', path: 'jobs/1947/photo.jpg', byteCount: 4096, sha256: fingerprint('d') },
		{ container: 'chat-images', path: 'site.png', byteCount: 512, sha256: fingerprint('e') }
	],
	sqlFiles: [
		{ name: 'database.bacpac', byteCount: 65536, sha256: fingerprint('f') },
		{ name: 'schema.md', byteCount: 300, sha256: fingerprint('0') },
		{ name: 'README.md', byteCount: 200, sha256: fingerprint('1') }
	]
};

/** Does what the person's script does with a list of upload links: sends every piece not already there, but the ones held back. */
export function sendThroughList(memory: MemoryArchives, listAddress: string, heldBack: string[]): void {
	const { sendingLists, bucket } = memory;
	for (const piece of sendingLists.get(listAddress) ?? []) {
		const isHeldBack = heldBack.includes(piece.exportPath);
		const isThereAlready = bucket.has(piece.storagePath);
		if (isHeldBack || isThereAlready) continue;
		bucket.set(piece.storagePath, piece.byteCount);
	}
}
