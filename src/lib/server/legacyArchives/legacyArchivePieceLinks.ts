import type { SupabaseClient } from '@supabase/supabase-js';
import { legacyArchiveBucket, piecePath } from './legacyArchiveBucket';
import type { LegacyArchive } from './legacyArchiveRecord';

/** Whether a link opens a file in the browser or downloads it under its own name. */
export type PieceOpening = 'open' | 'download';

export const pieceOpenings = { open: 'open', download: 'download' } as const;

/** A piece as it is opened: its own id, which is where it is kept, and the name it is downloaded under. */
export type OpenedPiece = { id: string; fileName: string };

/** A link to one piece of the archive that expires after the seconds given. */
export async function signPieceLink(supabase: SupabaseClient, archive: LegacyArchive, piece: OpenedPiece, opening: PieceOpening, lifetimeSeconds: number): Promise<string> {
	const options = opening === pieceOpenings.download ? { download: piece.fileName } : {};
	const storage = supabase.storage.from(legacyArchiveBucket);
	const { data, error } = await storage.createSignedUrl(piecePath(archive, piece.id), lifetimeSeconds, options);
	if (error !== null) throw error;
	return data.signedUrl;
}

/** The text of a piece that is written to be read, such as the schema or the README. */
export async function readPieceText(supabase: SupabaseClient, archive: LegacyArchive, pieceId: string): Promise<string> {
	const storage = supabase.storage.from(legacyArchiveBucket);
	const { data, error } = await storage.download(piecePath(archive, pieceId));
	if (error !== null) throw error;
	return data.text();
}
