import { countOf, memoryNow, piecesDeclared, type MemoryPiece } from './legacyArchiveMemoryPieces.fixture';
import type { ArchiveStarter, ArchivePiece, LegacyArchiveStore } from './legacyArchiveStore';
import type { ArchiveManifest } from '$lib/legacyArchives/legacyArchiveManifest';
import type { ArchiveStartGiven } from '$lib/legacyArchives/validateArchiveStart';
import type { LegacyArchive } from './legacyArchiveRecord';

const now = memoryNow;

/** Legacy archives held in memory, with a bucket of their own, for proving the actions end to end without a database. */
export class MemoryArchives {
	archives: LegacyArchive[] = [];
	pieces: MemoryPiece[] = [];
	bucket = new Map<string, number>();
	manifests = new Map<string, unknown>();
	sendingLists = new Map<string, ArchivePiece[]>();

	find(projectId: string, given: ArchiveStartGiven): LegacyArchive | null {
		const isSameExport = (archive: LegacyArchive) =>
			archive.projectId === projectId && archive.sourceSystem === given.sourceSystem && archive.exportReference === given.exportReference;
		return this.archives.find(isSameExport) ?? null;
	}

	begin(starter: ArchiveStarter, given: ArchiveStartGiven): LegacyArchive {
		const id = `archive-${this.archives.length + 1}`;
		const archive = { id, projectId: starter.projectId, ...given, loadedBy: starter.accountId, startedAt: now, laidOutAt: null, completedAt: null };
		this.archives.push(archive);
		return archive;
	}

	read(archiveId: string): LegacyArchive | null {
		return this.archives.find((archive) => archive.id === archiveId) ?? null;
	}

	piecesOf(archive: LegacyArchive): MemoryPiece[] {
		return this.pieces.filter((piece) => piece.id.startsWith(`${archive.id}/`));
	}

	waitingOf(archive: LegacyArchive): MemoryPiece[] {
		return this.piecesOf(archive).filter((piece) => piece.arrivedAt === null);
	}

	layOut(archive: LegacyArchive, manifest: ArchiveManifest): void {
		this.pieces.push(...piecesDeclared(archive, manifest));
		this.read(archive.id)!.laidOutAt = now;
	}

	publish(listed: ArchivePiece[]): string {
		const address = `memory://sending/${this.sendingLists.size + 1}`;
		this.sendingLists.set(address, listed);
		return address;
	}

	recordArrivals(archive: LegacyArchive): number {
		const isFinished = this.read(archive.id)!.completedAt !== null;
		if (isFinished) throw new Error('That legacy archive is finished, and nothing adds to it');
		const hasArrived = (piece: MemoryPiece) => this.bucket.get(piece.storagePath) === piece.byteCount;
		const arrived = this.waitingOf(archive).filter(hasArrived);
		for (const piece of arrived) piece.arrivedAt = now;
		return arrived.length;
	}

	complete(archive: LegacyArchive): boolean {
		const hasWaiting = this.waitingOf(archive).length > 0;
		if (hasWaiting) return false;
		this.read(archive.id)!.completedAt = now;
		return true;
	}

	get store(): LegacyArchiveStore {
		return memoryStoreOver(this);
	}
}

function memoryStoreOver(memory: MemoryArchives): LegacyArchiveStore {
	return {
		findArchive: async (projectId, given) => memory.find(projectId, given),
		insertArchive: async (starter, given) => memory.begin(starter, given),
		readArchive: async (archiveId) => memory.read(archiveId),
		signManifestUpload: async (archive) => `memory://manifests/${archive.id}`,
		readLatestManifest: async (archive) => memory.manifests.get(archive.id) ?? null,
		layOut: async (archive, manifest) => memory.layOut(archive, manifest),
		readWaitingPieces: async (archive, limit) => memory.waitingOf(archive).slice(0, limit),
		publishSendingList: async (_archive, listed) => memory.publish(listed),
		recordArrivals: async (archive) => ({ recorded: memory.recordArrivals(archive), mismatched: [] }),
		countPieces: async (archive) => countOf(memory.piecesOf(archive)),
		markComplete: async (archive) => memory.complete(archive)
	};
}
