import { exportPathOf, type ArchiveManifest } from '$lib/legacyArchives/legacyArchiveManifest';
import type { ArchiveCounts, ArchivePiece, PieceKind } from './legacyArchiveStore';
import type { LegacyArchive } from './legacyArchiveRecord';

/** A piece held in memory, with the rows it declares and when it arrived. */
export type MemoryPiece = ArchivePiece & { rowCount: number; arrivedAt: string | null };

/** The moment everything in memory happens at. */
export const memoryNow = '2026-12-03T15:00:00Z';

/** Every piece a manifest declares, laid out under the archive. */
export function piecesDeclared(archive: LegacyArchive, manifest: ArchiveManifest): MemoryPiece[] {
	const piece = (kind: PieceKind, exportPath: string, given: { byteCount: number; sha256: string }, rowCount = 0): MemoryPiece => {
		const id = `${archive.id}/${exportPath}`;
		return { id, kind, exportPath, storagePath: `${archive.projectId}/${id}`, byteCount: given.byteCount, sha256: given.sha256, rowCount, arrivedAt: null };
	};
	const tables = manifest.tables.map((table) => piece('table', exportPathOf.table(table), table, table.rowCount));
	const files = manifest.files.map((file) => piece('file', exportPathOf.file(file), file));
	return [...tables, ...files, ...manifest.sqlFiles.map((sqlFile) => piece('sql_file', exportPathOf.sqlFile(sqlFile), sqlFile))];
}

/** What the pieces declare and how many have arrived. */
export function countOf(pieces: MemoryPiece[]): ArchiveCounts {
	const ofKind = (kind: PieceKind) => pieces.filter((piece) => piece.kind === kind).length;
	const arrived = pieces.filter((piece) => piece.arrivedAt !== null).length;
	const rows = pieces.reduce((total, piece) => total + piece.rowCount, 0);
	const bytes = pieces.reduce((total, piece) => total + piece.byteCount, 0);
	return { tables: ofKind('table'), rows, files: ofKind('file'), sqlFiles: ofKind('sql_file'), bytes, arrived, waiting: pieces.length - arrived };
}
