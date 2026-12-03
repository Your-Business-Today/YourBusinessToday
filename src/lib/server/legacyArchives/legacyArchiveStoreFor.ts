import type { SupabaseClient } from '@supabase/supabase-js';
import { countPiecesOf, layOutPieces, markCompleteOf, readWaitingPiecesOf, recordArrivalsOf } from './supabaseArchivePieces';
import { findArchiveOf, insertArchiveFor, readArchiveById } from './supabaseArchiveRows';
import { readLatestManifestOf, signManifestUploadFor } from './supabaseArchiveManifests';
import { publishSendingListOf } from './supabaseSendingList';
import type { LegacyArchiveStore } from './legacyArchiveStore';

/** The legacy archives as the person behind this client may reach them: every row and file through its own policies. */
export function legacyArchiveStoreFor(supabase: SupabaseClient): LegacyArchiveStore {
	return {
		findArchive: (projectId, given) => findArchiveOf(supabase, projectId, given),
		insertArchive: (starter, given) => insertArchiveFor(supabase, starter, given),
		readArchive: (archiveId) => readArchiveById(supabase, archiveId),
		signManifestUpload: (archive) => signManifestUploadFor(supabase, archive),
		readLatestManifest: (archive) => readLatestManifestOf(supabase, archive),
		layOut: (archive, manifest) => layOutPieces(supabase, archive, manifest),
		readWaitingPieces: (archive, limit) => readWaitingPiecesOf(supabase, archive, limit),
		publishSendingList: (archive, pieces) => publishSendingListOf(supabase, archive, pieces),
		recordArrivals: (archive) => recordArrivalsOf(supabase, archive),
		countPieces: (archive) => countPiecesOf(supabase, archive),
		markComplete: (archive) => markCompleteOf(supabase, archive)
	};
}
