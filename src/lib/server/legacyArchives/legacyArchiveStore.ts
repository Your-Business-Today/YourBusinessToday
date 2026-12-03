import type { ArchiveStartGiven } from '$lib/legacyArchives/validateArchiveStart';
import type { ArchiveManifest } from '$lib/legacyArchives/legacyArchiveManifest';
import type { LegacyArchive } from './legacyArchiveRecord';

/** The kinds of piece an export is sent in. */
export type PieceKind = 'table' | 'file' | 'sql_file';

/** One piece of an export as it is sent: where it sits in the export, where it is kept, and what it must be. */
export type ArchivePiece = { id: string; kind: PieceKind; exportPath: string; storagePath: string; byteCount: number; sha256: string };

/** What an archive declares, and how many of its pieces have arrived. */
export type ArchiveCounts = { tables: number; rows: number; files: number; sqlFiles: number; bytes: number; arrived: number; waiting: number };

/** What recording the arrivals found: how many were kept now, and the pieces whose file is not the size declared. */
export type ArrivalsRecorded = { recorded: number; mismatched: string[] };

/** Who starts an archive, and on which project. */
export type ArchiveStarter = { projectId: string; accountId: string };

/** Where a legacy archive is kept: its rows and its private bucket, as the person asking may reach them. */
export type LegacyArchiveStore = {
	findArchive: (projectId: string, given: ArchiveStartGiven) => Promise<LegacyArchive | null>;
	insertArchive: (starter: ArchiveStarter, given: ArchiveStartGiven) => Promise<LegacyArchive | null>;
	readArchive: (archiveId: string) => Promise<LegacyArchive | null>;
	signManifestUpload: (archive: LegacyArchive) => Promise<string>;
	readLatestManifest: (archive: LegacyArchive) => Promise<unknown | null>;
	layOut: (archive: LegacyArchive, manifest: ArchiveManifest) => Promise<void>;
	readWaitingPieces: (archive: LegacyArchive, limit: number) => Promise<ArchivePiece[]>;
	publishSendingList: (archive: LegacyArchive, pieces: ArchivePiece[]) => Promise<string>;
	recordArrivals: (archive: LegacyArchive) => Promise<ArrivalsRecorded>;
	countPieces: (archive: LegacyArchive) => Promise<ArchiveCounts>;
	markComplete: (archive: LegacyArchive) => Promise<boolean>;
};
