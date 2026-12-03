import type { SupabaseClient } from '@supabase/supabase-js';
import type { ArchiveCounts, ArchivePiece, ArrivalsRecorded, PieceKind } from './legacyArchiveStore';
import type { ArchiveManifest } from '$lib/legacyArchives/legacyArchiveManifest';
import type { LegacyArchive } from './legacyArchiveRecord';

const pieceColumns = 'id, kind, export_path, storage_path, byte_count, sha256';

/** Lays out every piece the manifest declares, all or none, in one call of the database. */
export async function layOutPieces(supabase: SupabaseClient, archive: LegacyArchive, manifest: ArchiveManifest): Promise<void> {
	const { error } = await supabase.rpc('lay_out_legacy_archive', { archive: archive.id, manifest });
	if (error !== null) throw error;
}

/** The pieces that have not arrived, in the order of their place in the export, as many as asked for. */
export async function readWaitingPiecesOf(supabase: SupabaseClient, archive: LegacyArchive, limit: number): Promise<ArchivePiece[]> {
	const { data, error } = await supabase
		.from('legacy_archive_pieces')
		.select(pieceColumns)
		.eq('archive_id', archive.id)
		.is('arrived_at', null)
		.order('export_path', { ascending: true })
		.range(0, limit - 1);
	if (error !== null) throw error;
	return (data ?? []).map(parsePiece);
}

/** Records every waiting piece whose file is in storage at the size declared. */
export async function recordArrivalsOf(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArrivalsRecorded> {
	const { data, error } = await supabase.rpc('record_legacy_archive_arrivals', { archive: archive.id });
	if (error !== null) throw error;
	return { recorded: Number(data.recorded), mismatched: (data.mismatched as string[]) ?? [] };
}

/** What the archive declares and how much of it has arrived. */
export async function countPiecesOf(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchiveCounts> {
	const { data, error } = await supabase.rpc('legacy_archive_counts', { archive: archive.id });
	if (error !== null) throw error;
	const { tables, rows, files, sqlFiles, bytes, arrived, waiting } = data as Record<string, unknown>;
	return { tables: Number(tables), rows: Number(rows), files: Number(files), sqlFiles: Number(sqlFiles), bytes: Number(bytes), arrived: Number(arrived), waiting: Number(waiting) };
}

/** Finishes the archive, which the database refuses while any piece has not arrived. */
export async function markCompleteOf(supabase: SupabaseClient, archive: LegacyArchive): Promise<boolean> {
	const { data, error } = await supabase.rpc('complete_legacy_archive', { archive: archive.id });
	if (error !== null) throw error;
	return data === true;
}

function parsePiece(row: Record<string, unknown>): ArchivePiece {
	return {
		id: String(row.id),
		kind: row.kind as PieceKind,
		exportPath: String(row.export_path),
		storagePath: String(row.storage_path),
		byteCount: Number(row.byte_count),
		sha256: String(row.sha256)
	};
}
